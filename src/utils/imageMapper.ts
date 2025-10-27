// Mapeo estático de rutas a require() para evitar require dinámico
// React Native no permite require() con strings dinámicos
export const imagePathToRequire: Record<string, any> = {
    '@/src/assets/images/miso1.png': require('@/src/assets/images/miso1.png'),
    '@/src/assets/images/miso2.png': require('@/src/assets/images/miso2.png'),
    '@/src/assets/images/miso3.png': require('@/src/assets/images/miso3.png'),
    '@/src/assets/images/miso4.png': require('@/src/assets/images/miso4.png'),
    '@/src/assets/images/miso5.png': require('@/src/assets/images/miso5.png'),
    '@/src/assets/images/miso6.png': require('@/src/assets/images/miso6.png'),
    '@/src/assets/images/exam.png': require('@/src/assets/images/exam.png'),
    '@/src/assets/images/speculum.png': require('@/src/assets/images/speculum.png'),
    '@/src/assets/images/2030Min.png': require('@/src/assets/images/2030Min.png'),
    '@/src/assets/images/aftercare.png': require('@/src/assets/images/aftercare.png'),
    '@/src/assets/images/two_pen.png': require('@/src/assets/images/two_pen.png'),
    '@/src/assets/images/one_pen.png': require('@/src/assets/images/one_pen.png'),
    '@/src/assets/images/rod.png': require('@/src/assets/images/rod.png'),
    '@/src/assets/images/abortion_sec_1.png': require('@/src/assets/images/abortion_sec_1.png'),
    '@/src/assets/images/medication_abortion.png': require('@/src/assets/images/medication_abortion.png'),
    '@/src/assets/images/procedural_abortion.png': require('@/src/assets/images/procedural_abortion.png'),
    '@/src/assets/images/menstruacionIcon.png': require('@/src/assets/images/menstruacionIcon.png'),
    '@/src/assets/images/stisIcon.png': require('@/src/assets/images/stisIcon.png'),
    '@/src/assets/images/sexualityIcon.png': require('@/src/assets/images/sexualityIcon.png'),
    '@/src/assets/images/pregnancyIcon.png': require('@/src/assets/images/pregnancyIcon.png'),
    '@/src/assets/images/miscarriageIcon.png': require('@/src/assets/images/miscarriageIcon.png'),
    '@/src/assets/images/contraceptionIcon.png': require('@/src/assets/images/contraceptionIcon.png'),
    '@/src/assets/images/copper_diu.png': require('@/src/assets/images/copper_diu.png'),
    '@/src/assets/images/diu.png': require('@/src/assets/images/diu.png'),
    '@/src/assets/images/implante.png': require('@/src/assets/images/implante.png'),
    '@/src/assets/images/shot.png': require('@/src/assets/images/shot.png'),
    '@/src/assets/images/path.png': require('@/src/assets/images/path.png'),
    '@/src/assets/images/pill.png': require('@/src/assets/images/pill.png'),
    '@/src/assets/images/ring.png': require('@/src/assets/images/ring.png'),
    '@/src/assets/images/other_barriers.png': require('@/src/assets/images/other_barriers.png'),
    '@/src/assets/images/condom.png': require('@/src/assets/images/condom.png'),
    '@/src/assets/images/pull_out.png': require('@/src/assets/images/pull_out.png'),
    '@/src/assets/images/trompes.png': require('@/src/assets/images/trompes.png'),
    '@/src/assets/images/observation.png': require('@/src/assets/images/observation.png'),
    '@/src/assets/images/abstinence.png': require('@/src/assets/images/abstinence.png'),
    // Agregar más mapeos según sea necesario
  };
  
  export const getImageRequire = (imagePath: string | any): any => {
    console.log('imagePath', imagePath);
    if (typeof imagePath === 'string' && imagePath.includes('@/src/assets/images/')) {
      return imagePathToRequire[imagePath] || imagePath;
    }
    return imagePath;
  }; 