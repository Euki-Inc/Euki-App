import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { Icon } from '@/src/components/Icons';
import { getTranslation } from '@/src/translations/getTranslation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<any, 'MenstruationSurvey'>;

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

const ContraceptionMethodsPage = ({ navigation }: Props) => {
  const windowWidth = Dimensions.get('window').width;
  const flatListRef = useRef<FlatList>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [allSlides, setAllSlides] = useState<any[]>([]);
  // const [showResults, setShowResults] = useState(false);

  const CHECK_PATH = "M5 13l4 4L19 7";
  const [questions, setQuestions] = useState<QuestionType[]>([
    {
      id: 'q1',
      question: getTranslation('how_want_start_method'),
      options: [
        { id: 'q1_1', text: getTranslation('on_my_own') },
        { id: 'q1_2', text: getTranslation('Info-Contraception-Accordions_CompareMethodsQuizQuestion1Answer2') },
        { id: 'q1_3', text: getTranslation('want_permanent_method') },
      ],
      selectedOption: null,
    },
    {
      id: 'q2',
      question: getTranslation('how_often_use_method'),
      options: [
        { id: 'q2_1', text: getTranslation('when_i_have_sex') },
        { id: 'q2_2', text: getTranslation('daily') },
        { id: 'q2_3', text: getTranslation('weekly') },
        { id: 'q2_4', text: getTranslation('monthly') },
        { id: 'q2_5', text: getTranslation('yearly_or_less') },
      ],
      selectedOption: null,
    },
    {
      id: 'q3',
      question: getTranslation('how_important_is_pregnancy'),
      options: [
        { id: 'q3_1', text: getTranslation('very_important') },
        { id: 'q3_2', text: getTranslation('somewhat_important') },
        { id: 'q3_3', text: getTranslation('not_important') },
      ],
      selectedOption: null,
    },
    {
      id: 'q4',
      question: getTranslation('what_benefic_interest'),
      options: [
        { id: 'q4_1', text: getTranslation('regular_period') },
        { id: 'q4_2', text: getTranslation('lighter_bleeding') },
        { id: 'q4_3', text: getTranslation('less_cramping') },
        { id: 'q4_4', text: getTranslation('less_acne') },
      ],
      selectedOption: null,
    },
    {
      id: 'q5',
    question: getTranslation('what_side_effects_ok'),
      options: [
        { id: 'q5_1', text: getTranslation('lighter_period') },
        { id: 'q5_2', text: getTranslation('Info-Contraception-Accordions_CompareMethodsQuizQuestion5Answer2') },
        { id: 'q5_3', text: getTranslation('Info-Contraception-Accordions_CompareMethodsQuizQuestion5Answer3') },
        { id: 'q5_4', text: getTranslation('no_side_effects') },
      ],
      selectedOption: null,
    },
    {
      id: 'q6',
      question: getTranslation('how_stop_using_method'),
      options: [
        { id: 'q1_1', text: getTranslation('on_my_own') },
        { id: 'q1_2', text: getTranslation('Info-Contraception-Accordions_CompareMethodsQuizQuestion1Answer2') },
        { id: 'q1_3', text: getTranslation('want_permanent_method') },
      ],
      selectedOption: null,
    },
  ]);

  const [products, setProducts] = useState<ProductType[]>([
    {
      id: 'iud',
      id_number: 1,
      name: getTranslation('iud'),
      image: require('@/src/assets/images/diu.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'copper_uid',
      id_number: 2,
      name: getTranslation('copper_uid'),
      image: require('@/src/assets/images/copper_diu.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'implant',
      id_number: 3,
      name: getTranslation('implant'),
      image: require('@/src/assets/images/implante.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'shot',
      id_number: 4,
      name: getTranslation('shot'),
      image: require('@/src/assets/images/shot.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'patch',
      id_number: 5,
      name: getTranslation('patch'),
      image: require('@/src/assets/images/path.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'pill',
      id_number: 6,
      name: getTranslation('pill'),
      image: require('@/src/assets/images/pill.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'ring',
      id_number: 7,
      name: getTranslation('ring'),
      image: require('@/src/assets/images/ring.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'other_barriers',
      id_number: 8,
      name: getTranslation('other_barriers'),
      image: require('@/src/assets/images/other_barriers.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'condom',
      id_number: 9,
      name: getTranslation('condom'),
      image: require('@/src/assets/images/condom.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'pull_out',
      id_number: 10,
      name: getTranslation('pull_out'),
      image: require('@/src/assets/images/pull_out.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'tubes_tied',
      id_number: 11,
      name: getTranslation('tubes_tied'),
      image: require('@/src/assets/images/trompes.png'),
      isSelected: false,
      isRecommended: false,
    },
    {
      id: 'fertility_awareness',
      id_number: 12,
      name: getTranslation('rhythm'),
      image: require('@/src/assets/images/observation.png'),
      isSelected: false,
      isRecommended: false,
    },
  ]);

  const [questionProducts, setQuestionProducts] = useState<{[key: string]: ProductType[]}>({});

  useEffect(() => {
    const introSlide = {
      id: 'intro',
      type: 'intro',
      content: getTranslation('contraception_quiz_instructions')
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
        ? getTranslation('recommended_methods')
        : getTranslation('no_recommended_methods')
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

  // const hasAnswers = () => {
  //   return questions.some(q => q.selectedOption !== null);
  // };

  useEffect(() => {
    if (currentQuestionIndex > 0 && currentQuestionIndex <= questions.length) {
      const currentQuestion = questions[currentQuestionIndex - 1];
      
      if (currentQuestion && currentQuestion.selectedOption) {
        let updatedProducts: ProductType[] = products.map(p => ({...p, isRecommended: false}));
        
        if (currentQuestion.id === 'q1') {
          if (currentQuestion.selectedOption === 'q1_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness', 'pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q2') {
          if (currentQuestion.selectedOption === 'q2_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['patch'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_4') {
            updatedProducts = updatedProducts.map(p => {
              if (['shot', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q2_5') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q3') {
          if (currentQuestion.selectedOption === 'q3_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'tubes_tied'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q3_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q4') {
          if (currentQuestion.selectedOption === 'q4_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['copper_uid', 'pill'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'shot', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['implant', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q4_4') {
            updatedProducts = updatedProducts.map(p => {
              if (['patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q5') {
          if (currentQuestion.selectedOption === 'q5_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'implant', 'patch', 'pill', 'ring'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['copper_uid'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['shot'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q5_4') {
            updatedProducts = updatedProducts.map(p => {
              if (['other_barriers', 'condom', 'pull_out', 'tubes_tied', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          }
        }
        
        else if (currentQuestion.id === 'q6') {
          if (currentQuestion.selectedOption === 'q1_1') {
            updatedProducts = updatedProducts.map(p => {
              if (['patch', 'pill', 'ring', 'other_barriers', 'condom', 'pull_out', 'fertility_awareness'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_2') {
            updatedProducts = updatedProducts.map(p => {
              if (['iud', 'copper_uid', 'implant', 'shot'].includes(p.id)) {
                return {...p, isRecommended: true};
              }
              return {...p, isRecommended: false};
            });
          } else if (currentQuestion.selectedOption === 'q1_3') {
            updatedProducts = updatedProducts.map(p => {
              if (['tubes_tied'].includes(p.id)) {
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
    
    const hasUserAnswers = updatedQuestions.some(q => q.selectedOption !== null);
    
    const resultsIndex = allSlides.findIndex(slide => slide.id === 'results');
    if (resultsIndex !== -1) {
      const updatedSlides = [...allSlides];
      updatedSlides[resultsIndex] = {
        ...updatedSlides[resultsIndex],
        content: hasUserAnswers 
          ? getTranslation('recommended_methods_menstruation')
          : getTranslation('no_recommended_methods_menstruation')
      };
      setAllSlides(updatedSlides);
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
    router.push(`/(tabs)/info/[categories]/contraception/compare-methods/${productId}?fromQuiz=true`);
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
                    question.selectedOption === option.id ? styles.radioButtonSelected : null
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
            <Text style={styles.resultsText}>{item.content}</Text>
          </View>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation('back_button')}
        bookmarkData={{
          title: 'contraception',
          description: 'contraception_content',
          route: '/(tabs)/info/[categories]/contraception/compare-methods',
        }}
        centerTitle={getTranslation('quiz')}
        hideBookmarkButton={true}
        onDonePress={() => navigation.goBack()}
      />
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
      >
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
      </ScrollView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingVertical: 0,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  carouselContainer: {
    height: 280,
  },
  cardContainer: {
    height: 300,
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
    fontFamily: 'SFProText-Regular',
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
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    lineHeight: 18,
    maxWidth: '95%',
  },
});

export default ContraceptionMethodsPage;

