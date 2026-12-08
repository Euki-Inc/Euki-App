import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { Icon } from '@/src/components/Icons';
import { getTranslation } from '@/src/translations/getTranslation';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { fontFamily } from '@/src/theme/fonts';

interface ProductType {
  id: string;
  id_number: number;
  name: string;
  image: any;
  isSelected: boolean;
  isRecommended: boolean;
}

interface QuestionType {
  id: string;
  question: string;
  options: Array<{
    id: string;
    text: string;
  }>;
  selectedOption: string | null;
}

const CHECK_PATH = "M5 13l4 4L19 7";

const MenstruationSurvey = ({ navigation }: any) => {
  const windowWidth = Dimensions.get('window').width;
  const flatListRef = useRef<FlatList>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [allSlides, setAllSlides] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState<QuestionType[]>([
    {
      id: 'q1',
      question: getTranslation('id_prefer_to_get_menstrual_products'),
      options: [
        { id: 'q1_1', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion1Answer1') },
        { id: 'q1_2', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion1Answer2') },
        { id: 'q1_3', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion1Answer3') },
        { id: 'q1_4', text: getTranslation('online') },
        { id: 'q1_5', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion1Answer5') },
      ],
      selectedOption: null,
    },
    {
      id: 'q2',
        question: getTranslation('id_prefer_to_pay'),
      options: [
        { id: 'q2_1', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion2Answer1') },
        { id: 'q2_2', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion2Answer2') },
        { id: 'q2_3', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion2Answer3') },
      ],
      selectedOption: null,
    },
    {
      id: 'q3',
      question: getTranslation('id_like_a_product_i_can_swim_in'),
      options: [
        { id: 'q3_1', text: getTranslation('yes') },
        { id: 'q3_2', text: getTranslation('no') },
      ],
      selectedOption: null,
    },
    {
      id: 'q4',
      question: getTranslation('i_want_a_product_that_i_only_have_to_change_every'),
      options: [
        { id: 'q4_1', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion4Answer1') },
        { id: 'q4_2', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion4Answer2') },
        { id: 'q4_3', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion4Answer3') },
      ],
      selectedOption: null,
    },
    {
      id: 'q5',
        question: getTranslation('id_prefer_a_product_that_i_can'),
      options: [
        { id: 'q5_1', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion5Answer1') },
        { id: 'q5_2', text: getTranslation('Info-Menstruation-Accordions_ProductQuizQuestion5Answer2') },
      ],
      selectedOption: null,
    },
  ]);

  const [products, setProducts] = useState<ProductType[]>([
    {
      id: 'Info-Menstruation-Accordions-Products_ResuablePad',
      id_number: 1,
      name: getTranslation('Info-Menstruation-Accordions-Products_ResuablePad'),
      image: require('@/src/assets/images/menstraution_product1.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_DisposablePad',
      id_number: 2,
      name: getTranslation('Info-Menstruation-Accordions-Products_DisposablePad'),
      image: require('@/src/assets/images/menstraution_product2.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_Tampon',
      id_number: 3,
      name: getTranslation('Info-Menstruation-Accordions-Products_Tampon'),
      image: require('@/src/assets/images/menstraution_product3.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_MenstrualCup',
      id_number: 4,
      name: getTranslation('Info-Menstruation-Accordions-Products_MenstrualCup'),
      image: require('@/src/assets/images/menstraution_product4.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_MenstrualDisc',
      id_number: 5,
      name: getTranslation('Info-Menstruation-Accordions-Products_MenstrualDisc'),
      image: require('@/src/assets/images/menstraution_product5.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_PeriodUnderwear',
      id_number: 6,
      name: getTranslation('Info-Menstruation-Accordions-Products_PeriodUnderwear'),
      image: require('@/src/assets/images/menstraution_product6.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'Info-Menstruation-Accordions-Products_Liner',
      id_number: 7,
      name: getTranslation('Info-Menstruation-Accordions-Products_Liner'),
      image: require('@/src/assets/images/menstraution_product7.png'),
      isSelected: false,
      isRecommended: false,
    },
  ]);

  const [questionProducts, setQuestionProducts] = useState<{[key: string]: ProductType[]}>({});

  useEffect(() => {
    const introSlide = {
      id: 'intro',
      type: 'intro',
      content: getTranslation('Info-Menstruation-Accordions_ProductQuizLaunch')
    };
    
    const questionSlides = questions.map(q => ({
      id: q.id,
      type: 'question',
      question: q
    }));
    
    const hasUserAnswers = questions.some(q => q.selectedOption !== null);
    const resultsSlide = {
      id: 'results',
      type: 'results',
      content: hasUserAnswers 
        ? getTranslation('recommended_methods_menstruation')
        : getTranslation('no_recommended_methods_menstruation')
    };
    
    setAllSlides([introSlide, ...questionSlides, resultsSlide]);
  }, [questions]);

  useEffect(() => {
    if (currentQuestionIndex === 0) {
      const resetProducts = products.map(p => ({...p, isRecommended: false}));
      setProducts(resetProducts);
    } else if (currentQuestionIndex > 0 && currentQuestionIndex <= questions.length) {
      const currentQuestion = questions[currentQuestionIndex - 1];
      if (currentQuestion && questionProducts[currentQuestion.id]) {
        setProducts(questionProducts[currentQuestion.id]);
      } else {
        const resetProducts = products.map(p => ({...p, isRecommended: false}));
        setProducts(resetProducts);
      }
    } else if (currentQuestionIndex === questions.length + 1) {
      updateResultsProducts();
    }
  }, [currentQuestionIndex, questionProducts]);

  const updateResultsProducts = () => {
    const scores: {[key: string]: number} = {};
    
    questions.forEach(question => {
      if (question.selectedOption) {
        const productsForQuestion = questionProducts[question.id];
        if (productsForQuestion) {
          productsForQuestion.forEach(product => {
            if (product.isRecommended) {
              scores[product.id] = (scores[product.id] || 0) + 1;
            }
          });
        }
      }
    });
    
    const topProductIds = Object.keys(scores)
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 3);
    
    const updatedProducts = products.map(p => ({
      ...p,
      isRecommended: topProductIds.includes(p.id)
    }));
    
    setProducts(updatedProducts);
  };

  const hasAnswers = () => {
    return questions.some(q => q.selectedOption !== null);
  };

  useEffect(() => {
    if (currentQuestionIndex > 0 && currentQuestionIndex <= questions.length) {
      const currentQuestion = questions[currentQuestionIndex - 1];
      
      if (currentQuestion && currentQuestion.selectedOption) {
        let updatedProducts: ProductType[] = products.map(p => ({...p, isRecommended: false}));
        
        if (currentQuestion.id === 'q1') {
          if (currentQuestion.selectedOption === 'q1_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_MenstrualCup', 'Info-Menstruation-Accordions-Products_MenstrualDisc', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_ResuablePad', 'Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_4') {
            updatedProducts = updatedProducts.map(p => ({...p, isRecommended: true}));
          } else if (currentQuestion.selectedOption === 'q1_5') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q2') {
          if (currentQuestion.selectedOption === 'q2_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_MenstrualDisc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_ResuablePad', 'Info-Menstruation-Accordions-Products_MenstrualCup', 'Info-Menstruation-Accordions-Products_PeriodUnderwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q3') {
          if (currentQuestion.selectedOption === 'q3_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_MenstrualCup', 'Info-Menstruation-Accordions-Products_MenstrualDisc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_ResuablePad', 'Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_PeriodUnderwear', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q4') {
          if (currentQuestion.selectedOption === 'q4_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_ResuablePad', 'Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_PeriodUnderwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_MenstrualCup', 'Info-Menstruation-Accordions-Products_MenstrualDisc', 'Info-Menstruation-Accordions-Products_PeriodUnderwear'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q5') {
          if (currentQuestion.selectedOption === 'q5_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_ResuablePad', 'Info-Menstruation-Accordions-Products_DisposablePad', 'Info-Menstruation-Accordions-Products_PeriodUnderwear', 'Info-Menstruation-Accordions-Products_Liner'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['Info-Menstruation-Accordions-Products_Tampon', 'Info-Menstruation-Accordions-Products_MenstrualCup', 'Info-Menstruation-Accordions-Products_MenstrualDisc'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        setProducts(updatedProducts);
        
        setQuestionProducts(prev => ({
          ...prev,
          [currentQuestion.id]: updatedProducts
        }));
      }
    }
  }, [currentQuestionIndex, questions]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? {...q, selectedOption: optionId} : q
    );
    setQuestions(updatedQuestions);
  };

  const handlePageChange = (event: any) => {
    const offset = event.nativeEvent.contentOffset.x;
    const page = Math.round(offset / windowWidth);
    if (page !== currentQuestionIndex) {
      setCurrentQuestionIndex(page);
    }
  };

  const handleScroll = (event: any) => {
    const offset = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(offset / windowWidth);
    
    const tolerance = 20; 
    const targetOffset = currentPage * windowWidth;
    
    if (Math.abs(offset - targetOffset) < tolerance) {
      if (currentPage !== currentQuestionIndex && currentPage >= 0 && currentPage < allSlides.length) {
        setCurrentQuestionIndex(currentPage);
      }
    }
  };

  const handleProductPress = (productId: number) => {
    router.push(`/(tabs)/info/[categories]/menstruation/products/${productId}`);
  };

  const resetSurvey = () => {
    setShowResults(false);
    setQuestions(questions.map(q => ({...q, selectedOption: null})));
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({ index: 0, animated: true });
    }, 100);
  };

  const renderSlideItem = ({ item, index }: { item: any, index: number }) => {
    if (item.type === 'intro') {
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.introCard]}>
            <Text style={styles.introText}>{item.content}</Text>
          </View>
        </View>
      );
    } else if (item.type === 'question') {
      const question = item.question;
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.questionCard]}>
            <Text style={styles.questionText}>{question.question}</Text>
            <View style={styles.optionsContainer}>
              {question.options.map((option: {id: string, text: string}) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    question.selectedOption === option.id && styles.selectedOption
                  ]}
                  onPress={() => handleSelectOption(question.id, option.id)}
                >
                  <View style={[
                    styles.radioButton,
                    question.selectedOption === option.id && styles.radioButtonSelected
                  ]}>
                    {question.selectedOption === option.id && (
                      <Icon path={CHECK_PATH} size={16} color="#fff" />
                    )}
                  </View>
                  <Text style={styles.optionText}>{option.text}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      );
    } else if (item.type === 'results') {
      return (
        <View style={[styles.slideItem, { width: windowWidth }]}>
          <View style={[styles.card, styles.introCard]}>
            <Text style={styles.resultsText}>
              {item.content}
            </Text>
          </View>
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation('back_button')}
        centerTitle={getTranslation('quiz')}
        hideBookmarkButton={true}
        onDonePress={() => navigation.goBack()}
      />
      <View style={styles.content}>
        <View style={styles.carouselContainer}>
          <FlatList
            ref={flatListRef}
            data={allSlides}
            renderItem={renderSlideItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
            initialScrollIndex={0}
            snapToAlignment="center"
            snapToInterval={windowWidth}
            decelerationRate="normal"
            getItemLayout={(data, index) => ({
              length: windowWidth,
              offset: windowWidth * index,
              index,
            })}
            onScroll={handleScroll}
            contentContainerStyle={styles.flatListContainer}
            scrollEventThrottle={1}
            bounces={false}
            overScrollMode="never"
            disableIntervalMomentum={true}
          />
        </View>
        
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.productItem}
              onPress={() => handleProductPress(product.id_number)}
            >
              <Image 
                source={product.image} 
                style={[
                  styles.productImage,
                  !product.isRecommended && styles.disabledImage
                ]} 
              />
              <Text style={[
                styles.productText,
                product.isRecommended ? styles.recommendedText : styles.disabledText
              ]}>
                {product.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingVertical: 0,
  },
  carouselContainer: {
    height: 280, 
  },
  cardContainer: {
    height: 280,
    marginBottom: 30,
  },
  slideItem: {
    height: 280,
    width: '100%',
    alignItems: 'center',
    paddingTop: 0,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    height: 260, 
    width: '93%', 
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  introCard: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionCard: {
    justifyContent: 'flex-start',
  },
  introText: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    lineHeight: 24,
    alignSelf: 'flex-start',
    width: '100%',
    textAlign: 'center',
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
    paddingVertical: 4,
    paddingHorizontal: 2,
    borderRadius: 3,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3880',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  radioButtonSelected: {
    backgroundColor: '#4A3880',
    borderColor: '#4A3880',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOption: {
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  productItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  recommendedProduct: {
    opacity: 1,
  },
  disabledProduct: {
    opacity: 0.4,
  },
  productImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  disabledImage: {
    opacity: 0.4,
  },
  productText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  disabledText: {
    color: '#999',
  },
  recommendedText: {
    color: '#4A3880',
    fontWeight: 'bold',
  },
  resetButton: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resetButtonText: {
    color: '#4A3880',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultTitle: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    textAlign: 'center',
  },
  flatListContainer: {
    paddingHorizontal: 0,
  },
  resultsProductsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    width: '100%',
  },
  resultProductItem: {
    width: '30%',
    alignItems: 'center',
    marginHorizontal: 5,
    marginBottom: 10,
  },
  resultProductImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  resultProductText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
  resultsCard: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A3880',
    marginBottom: 20,
    textAlign: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 20,
  },
  resultsText: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'left',
    color: '#000000',
    lineHeight: 24,
    paddingHorizontal: 5,
    maxWidth: '95%',
  },
});

export default MenstruationSurvey;

