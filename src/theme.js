import {extractFont} from 'react-native-svg/lib/typescript/lib/extract/extractText';

/ eslint-disable /;
// theme.js
export const colors = {
  // primary: '#24C5B5',           // Primary Green
  primary: '#138456', // Primary Green
  // secondary: '#36D794',         // Accent Green

  secondary: '#6DC1A2', // Accent Green
  background: '#F1F8E9', // Light Green Background
  surface: '#FFFFFF', // Surface Color
  error: '#B00020', // Error Color
  textPrimary: '#36D794', // Dark Green for Text
  textSecondary: '#36D794', // Secondary Text Color
  text: '#333',
  buttonBackground: '#4CAF50', // Primary Green for Buttons
  buttonText: '#FFFFFF', // White Text for Buttons
  // gradientStart: '#24C5B5',     // Light Green Gradient Start
  // gradientEnd: '#38D691',       // Dark Green Gradient End
  representationBackground: '#cbf4f0', // Light Green Background for Representation Dashboard
  gradientStart: '#138456', // Light Green Gradient Start
  gradientEnd: '#6DC1A2', // Dark Green Gradient End
  registerationButton:['#49d50dff','#0f905cff'],
  orangebtn: '#FF5722', // Orange Button Color
  footerText: '#1B5E20',
  headerColor: '#2E7D32',
  shadowColor: '#000',
  redbtn: 'red',
  subHeading: '#6b7280',
  redBox: '#ffebed',
  btnGradientStart: '#21D4FD',
  btnGradientend: '#B721FF',
  placeholderText: '#EEE', // Placeholder Text Color
  searchColor: '#C9A035', // Search Bar Color
  linkdInColor: '#0A66C2',
  facebookColor: '#1877F3',
  twitterColor: '#1DA1F2',
  redGradientStart: '#B71C1C',
  redGradientEnd: '#E53935',
  downloadGradientStart: '#fedee9',
  downloadGradientEnd: '#cdf5f7',
  blurBtn: 'blue',
  formerGradientStart: '#e0f7fa',
  formerGradientEnd: '#ffffffff',
  offWhite: '#f1f8e9',
  teamGradientStart: '#f24b37',
  teamGradientEnd: '#e12a6c',
  secondTeamGradientStart: '#a80b7f',
  secondTeamGradientEnd: '#b41adc',
  thirdTeamGradientStart: '#26a4c8',
  thirdTeamGradientEnd: '#a332f6',
  avatar: '#8364e8',
  uploadbtnGradientstart: '#7ce0d8',
  uploadbtnGradientend: '#9cafe3',
  chartBackground: '#e5e7eb',
  switchText: '#333',
  tintColor1: '#ee476e',
  tintColor2: '#0f8ab3',
  tintColor3: '#4eae50',
  searchButton: '#C9A035',
  gradientBackgroundEnd: '#8dfbf5ff',
  gradientBackgroundStart: '#fddfe9',
};



export const fontSizes = {
  xSmall: 12,
  small: 16,
  medium: 18,
  large: 20,
  mlarge: 22,
  xLarge: 30,
  xxLarge: 40,
  Largest: 60,
};

export const spacing = {
  xxSmall: 3,
  xSmall: 5,
  small: 8,
  medium: 16,
  large: 24,
  xLarge: 30,
  extraLarge: 50,
  xxLarge: 40,
  Largest: 100,
  maxSpace: 300,
};
export const fontfamily = {
  bold: 'calibri-bold',
  regular: 'calibri-regular',
};
export const borderRadius = {
  xxSmall: 2,
  xSmall: 5,
  small: 10,
  medium: 20,
  large: 30,
  xLarge: 40,
};
export const width = {
  full: '100%',
  half: '48%',
  quater: '70%',
  quater2: '90%',
  quater3: '80%',
  drawerWidth: 320,
  small: 16,
  medium: 24,
  medium2: 40,
  large2: 60,
  large: 80,
  smallWidth: 75,
  xWidth: 100,
  maxWidth: 150,
 datebuttonWidth:160,
  maxWidth2: 180,
  xmaxWidth: 200,
  xxmaxWidth: 400,
  maximum: 300,
  borderWidth: 1,
  borderWidth2: 3,
  logoWidth: 125,
  iconWidth: 20,
  logo2: 250,
  buttonWidth: 350,
  avatar: 90,
};
export const height = {
  full: 150,
  medium: 50,
  quater: 75,
  quater2: 80,
  quater3: 90,
  verySmall: 1.5,
  largeHeight: 200,
  secondHeight: 250,
  maxheight: 450,
  cardHeight: 30,
  card2Height: 350,
  sliderHeight: 24,
  quater2Height: '75%',
  quaterHeigth: '80%',
  halfHeight: '42%',
  fullHeight: '100%',
  iconHeight: 40,
  iconHeight2: 20,
  xSmall: 8,
  imageContainer: 100,
  gradientHeight: 120,
  avatarHeight: 60,
  carousalHeight: 300,
  searchBarHeight: 45,
  profileHeight: 10,
  imagePreview: '70%',
  sectionHeight: 350,
  verySmall: 2,
  logo: 100,
  logoHeight: 125,
};
export const elevation = {
  cardElevation: 4,
};
export const iconSize = {
  full: 100,
  medium: 32,
  quater: 24,
  small: 22,
  xSmall: 20,
  xxSmall: 18,
};
export const alignment = {
  center: 'center',
  flexEnd: 'flex-end',
};
const theme = {
  colors,
  fontSizes,
  spacing,
  fontfamily,
};

export default theme;
