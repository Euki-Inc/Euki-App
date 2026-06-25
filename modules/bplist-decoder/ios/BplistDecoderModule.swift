import ExpoModulesCore
import Foundation

public class BplistDecoderModule: Module {
  public func definition() -> ModuleDefinition {
    Name("BplistDecoder")

    /**
     * Decodes a binary NSKeyedArchiver blob (bplist00) from a base64 string.
     *
     * Strategy:
     *  1. Try NSKeyedUnarchiver with a strict allowed-class list (covers all
     *     Core Data counter/emotion/body arrays which are NSArray<NSNumber>).
     *  2. Fall back to NSKeyedUnarchiver without secure coding (handles custom
     *     Euki.* classes — they will be decoded as generic NSObject containers
     *     and mapped to their key/value pairs via reflection).
     *  3. Final fallback: raw PropertyListSerialization (non-keyed plists).
     *
     * Returns a JSON-safe JS value or nil on failure.
     */
    Function("decode") { (base64: String) -> Any? in
      guard
        let data = Data(base64Encoded: base64, options: .ignoreUnknownCharacters)
      else { return nil }

      // 1. Secure decoding — handles NSArray<NSNumber>, NSString, NSDate, NSData.
      //    Include mutable variants so NSMutableArray blobs (common in Obj-C apps) succeed.
      let allowedClasses: [AnyClass] = [
        NSArray.self, NSMutableArray.self,
        NSDictionary.self, NSMutableDictionary.self,
        NSSet.self, NSMutableSet.self,
        NSNumber.self,
        NSString.self, NSMutableString.self,
        NSDate.self, NSData.self, NSMutableData.self, NSNull.self,
      ]
      if let obj = try? NSKeyedUnarchiver.unarchivedObject(ofClasses: allowedClasses, from: data) {
        NSLog("[BplistDecoder] secure decode succeeded: %@", String(describing: type(of: obj)))
        return BplistDecoderModule.toJsonSafe(obj)
      }
      NSLog("[BplistDecoder] secure decode failed, trying non-secure path")

      // 2. Non-secure fallback — allows custom Euki.Appointment etc.
      //    The class won't exist in this binary; NSKeyedUnarchiver will
      //    substitute NSObject, letting us extract keyed values via KVC.
      do {
        let unarchiver = try NSKeyedUnarchiver(forReadingFrom: data)
        unarchiver.requiresSecureCoding = false
        if let obj = unarchiver.decodeObject(forKey: NSKeyedArchiveRootObjectKey) {
          return BplistDecoderModule.toJsonSafe(obj)
        }
      } catch { /* fall through */ }

      // 3. Raw bplist (non-keyed-archived data)
      if let plist = try? PropertyListSerialization.propertyList(from: data, options: [], format: nil) {
        return BplistDecoderModule.toJsonSafe(plist)
      }

      return nil
    }
  }

  // Recursively converts a plist/KVC value to a JSON-serialisable type.
  private static func toJsonSafe(_ value: Any) -> Any? {
    switch value {
    case let array as [Any]:
      return array.compactMap { toJsonSafe($0) }

    case let dict as [AnyHashable: Any]:
      var result: [String: Any] = [:]
      for (k, v) in dict {
        if let key = k as? String, let safe = toJsonSafe(v) {
          result[key] = safe
        }
      }
      return result

    case let date as Date:
      return ISO8601DateFormatter().string(from: date)

    case let data as Data:
      return data.base64EncodedString()

    case let number as NSNumber:
      // Distinguish Bool from Int/Double — CFBooleanRef has ObjC type 'c'
      if String(cString: number.objCType) == "c" {
        return number.boolValue
      }
      let d = number.doubleValue
      let i = number.intValue
      return Double(i) == d ? i : d

    case let string as String:
      return string

    case let obj as NSObject:
      // Generic NSObject (e.g. unknown Euki.* class) — extract accessible
      // string-keyed properties using key-value coding where possible.
      // The object's description often contains useful debug info too.
      var result: [String: Any] = [:]
      let mirror = Mirror(reflecting: obj)
      for child in mirror.children {
        if let label = child.label, let safe = toJsonSafe(child.value as AnyObject) {
          result[label] = safe
        }
      }
      if result.isEmpty {
        // Last resort: return the object's description as a string
        let desc = obj.description
        if !desc.isEmpty { return desc }
      }
      return result.isEmpty ? nil : result

    default:
      return nil
    }
  }
}
