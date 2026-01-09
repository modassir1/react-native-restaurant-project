import { View, Text, ScrollView, Image, TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import dineTime from "../../assets/images/dinetimelogo.png"
import Frame from "../../assets/images/Frame.png"
import { TouchableOpacity } from 'react-native'
import { Formik } from 'formik'
import validationSchema from '../../utils/signupSchema.js'
import { useRouter } from 'expo-router'
export default function signup() {
    const router = useRouter();
    const handleSubmit = (values) => {
        console.log("Form Values:", values);
        // Add your signup logic here
    }

    return (
        <SafeAreaView className="bg-[#2b2b2b]">
            <ScrollView contentContainerStyle={{ height: '100%' }}>
                <View className="m-2 flex justify-center items-center">
                    <Image source={dineTime} style={{ width: "300", height: "200" }} className="mx-auto mt-10" />
                    {/* <View className="w-3/4"> */}
                    <Text className="text-white text-lg text-center font-bold">
                        Let's Get Started!
                    </Text>
                    {/* </View> */}

                    <View className="w-3/4">
                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                                <View className="w-full">
                                    <Text className="text-[#f49b33] mt-4 mb-2">Email</Text>
                                    <TextInput
                                        className="h-12 border border-white text-white rounded px-2"
                                        // placeholder="Enter your email"
                                        keyboardType='email-address'
                                        onBlur={handleBlur("email")}
                                        value={values.email}
                                        onChangeText={handleChange('email')}
                                    />
                                    {touched.email && errors.email && (
                                        <Text className="text-red-500 text-xs mb-2">{errors.email}</Text>
                                    )}

                                    <Text className="text-[#f49b33] mt-4 mb-2">Password</Text>
                                    <TextInput
                                        className="h-12 border border-white text-white rounded px-2"
                                        secureTextEntry
                                        // placeholder="Enter your password"
                                        onBlur={handleBlur("password")}
                                        value={values.password}
                                        onChangeText={handleChange('password')}
                                    />
                                    {touched.password && errors.password && (
                                        <Text className="text-red-500 text-xs mb-2">{errors.password}</Text>
                                    )}


                                    <TouchableOpacity
                                        className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10 mb-6">
                                        <Text className="text-lg font-semibold text-center">
                                            Sign IN
                                        </Text>
                                    </TouchableOpacity>


                                    <TouchableOpacity onPress={() => router.push('/signup')} className="flex flex-row justify-center items-center">
                                        <Text className="text-white font-semibold">Already have an account?</Text>
                                        <Text className="text-[#f49b33] text-base font-semibold underline ml-2">Sign UP</Text>
                                    </TouchableOpacity>

                                    <Text className="text-center text-base font-semibold mb-4 text-white mt-6">
                                        <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" /> or {" "}
                                        <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" />
                                    </Text>

                                    <TouchableOpacity onPress={() => router.push('/home')} className="flex flex-row justify-center items-center">
                                        <Text className="text-white font-semibold">Be a</Text>
                                        <Text className="text-[#f49b33] text-base font-semibold underline ml-2">Guest User</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </Formik>
                    </View>
                </View>

                <View className="flex-1">
                    <Image source={Frame} className="w-full h-full" resizeMode="contain" />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}           