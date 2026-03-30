import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity,  KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Formik } from 'formik';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
import colors from '../../Constant/Color';
import { useNavigation, CommonActions } from '@react-navigation/native';
import ReactNativeHapticFeedback from "react-native-haptic-feedback";
import { Loader } from '../../Component/Index';
import NavigationString from '../../Constant/NavigationString';
import { useDispatch } from 'react-redux';
import { setToken } from '../../Redux/Slices/Token';
import { LoginSchema } from '../../Schemas';
import LoginStyle from './LoginStyle';

const hapticOptions = { enableVibrateFallback: true, ignoreAndroidSystemSettings: false };


const Login = () => {
  const Navigation: any = useNavigation()
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [loading, setLoading] = useState(false)
  const Dispatch = useDispatch();

  const HandleLogin = async (values: any) => {
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      Dispatch(setToken({ token: 'dummy-auth-token' }));
      Navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: NavigationString.Home }],
        })
      );
    }, 1500);

  }

  return (
    <View style={LoginStyle.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>

          {/* Header */}
          <View style={LoginStyle.header}>
            <LinearGradient
              colors={[colors.primary, colors.primaryLight || '#4c669f']}
              style={LoginStyle.gradient}
            >
              <Animated.Text
                entering={FadeInDown.delay(200).duration(800)}
                style={LoginStyle.logo}
              >
                Add  Logo
              </Animated.Text>
            </LinearGradient>
          </View>

          <Animated.View
            entering={FadeInUp.springify().damping(15)}
            style={LoginStyle.formContainer}
          >
            <View style={LoginStyle.sheetHandle} />

            <Text style={LoginStyle.title}>Welcome Back</Text>
            <Text style={LoginStyle.subtitle}>Enter your details to access your account</Text>

            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={LoginSchema}
              onSubmit={(values) => {
                HandleLogin(values)
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                <View style={{}}>
                  <Text style={LoginStyle.label}>Email Address</Text>
                  <View style={[LoginStyle.inputWrapper, touched.email && errors.email && LoginStyle.inputError]}>
                    <Mail size={20} color={touched.email && !errors.email ? colors.primary : colors.grayText} />
                    <TextInput
                      placeholder="name@example.com"
                      placeholderTextColor="#A0A0A0"
                      style={LoginStyle.input}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                    />
                  </View>
                  {errors.email && touched.email && <Text style={LoginStyle.errorText}>{errors.email}</Text>}

                  <Text style={[LoginStyle.label, { marginTop: 16 }]}>Password</Text>
                  <View style={[LoginStyle.inputWrapper, touched.password && errors.password && LoginStyle.inputError]}>
                    <Lock size={20} color={touched.password && !errors.password ? colors.primary : colors.grayText} />
                    <TextInput
                      placeholder="••••••••"
                      placeholderTextColor="#A0A0A0"
                      style={LoginStyle.input}
                      secureTextEntry={!passwordVisible}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      value={values.password}
                    />
                    <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                      {passwordVisible ? <EyeOff size={20} color={colors.grayText} /> : <Eye size={20} color={colors.grayText} />}
                    </TouchableOpacity>
                  </View>
                  {errors.password && touched.password && <Text style={LoginStyle.errorText}>{errors.password}</Text>}

                  <TouchableOpacity style={LoginStyle.forgotPass}>
                    <Text style={LoginStyle.forgotPassText}>Forgot Password?</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      ReactNativeHapticFeedback.trigger("impactLight", hapticOptions);
                      handleSubmit();
                    }}

                    style={LoginStyle.buttonShadow}
                  >
                    <LinearGradient
                      colors={[colors.primary, colors.primaryLight || '#4c669f']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={LoginStyle.button}
                    >
                      {
                        loading ? <Loader color={colors.white} size='small' /> : <>
                          <Text style={LoginStyle.buttonText}>Sign In</Text>
                          <ArrowRight size={20} color={colors.white} style={{ marginLeft: 8, marginTop: 5 }} /></>
                      }
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};



export default Login;