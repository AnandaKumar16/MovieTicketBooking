import React,{useState} from 'react';

import {
View,
Text,
StyleSheet,
SafeAreaView,
TextInput,
TouchableOpacity,
Pressable,
StatusBar,
Image,
KeyboardAvoidingView,
Platform,
ScrollView,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ForgotPasswordScreen=()=>{

const navigation=useNavigation();

const [email,setEmail]=useState('');
const [emailError,setEmailError]=useState('');
const [showError,setShowError]=useState(false);

const handleSendCode=()=>{

const gmailRegex=/^[a-zA-Z0-9._]+@gmail\.com$/;

if(email.trim()===''){

setShowError(true);

setEmailError(
'Please enter a valid email address.',
);

return;
}

if(!gmailRegex.test(email)){

setShowError(true);

setEmailError(
'Please enter a valid email address.',
);

return;
}

setShowError(false);
setEmailError('');

navigation.navigate('VerifyOTP');
};

return(
<SafeAreaView style={styles.container}>

<StatusBar
backgroundColor="#fff"
barStyle="dark-content"
/>

<KeyboardAvoidingView
style={{flex:1}}
behavior={
Platform.OS==='ios'
?'padding'
:'height'
}>

<ScrollView
contentContainerStyle={{flexGrow:1}}
keyboardShouldPersistTaps="handled">

{/* Back Button */}
<Pressable
onPress={()=>navigation.goBack()}
style={({pressed})=>[
styles.backBtn,
pressed&&styles.backBtnPressed,
]}>

<Ionicons
name="arrow-back"
size={24}
color="#000"
/>

</Pressable>

<View style={styles.overlay}>

{/* Logo */}
<Image
source={require('../assets/images/logo.png')}
style={styles.logo}
resizeMode="contain"
/>

<View style={styles.content}>

{/* Title */}
<Text style={styles.title}>
Reset Password To{'\n'}

<Text style={styles.italic}>
Continue Using
</Text>

</Text>

{/* Gmail Label */}
<Text style={styles.label}>
Gmail
</Text>

{/* Input Box */}
<View
style={[
styles.inputContainer,

showError&&{
borderColor:'red',
},
]}>

<Ionicons
name="mail-outline"
size={20}
color="#888"
/>

<TextInput
placeholder="Enter your Gmail"
placeholderTextColor="#999"
value={email}
style={styles.input}
keyboardType="email-address"
autoCapitalize="none"
autoCorrect={false}
returnKeyType="done"
blurOnSubmit={true}
onSubmitEditing={handleSendCode}

onChangeText={text=>{

let cleanedText=
text.replace(/\s/g,'');

setEmail(cleanedText);

const invalidSpecialCharRegex=
/[^a-zA-Z0-9._@]/;

if(
invalidSpecialCharRegex.test(
cleanedText,
)
){

setShowError(true);

setEmailError(
'Please enter a valid email address.',
);

}else{

setShowError(false);

setEmailError('');
}
}}
/>
</View>

{/* Error Message */}
{showError&&(
<View style={styles.errorContainer}>

<Ionicons
name="close-circle"
size={18}
color="red"
/>

<Text style={styles.errorText}>
{emailError}
</Text>

</View>
)}

{/* Send Code Button */}
<TouchableOpacity
style={styles.button}
onPress={handleSendCode}
activeOpacity={0.8}>

<Text style={styles.buttonText}>
Send Code
</Text>

</TouchableOpacity>

</View>
</View>
</ScrollView>
</KeyboardAvoidingView>
</SafeAreaView>
);
};

export default ForgotPasswordScreen;

const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:'#fff',
},

overlay:{
flex:1,
paddingHorizontal:24,
paddingTop:80,
},

backBtn:{
position:'absolute',
top:40,
left:15,
zIndex:10,

width:45,
height:45,
borderRadius:22.5,

justifyContent:'center',
alignItems:'center',

backgroundColor:'transparent',
},

backBtnPressed:{
backgroundColor:'#F2F2F2',
},

logo:{
width:180,
height:80,
alignSelf:'center',
marginBottom:40,
},

content:{
marginTop:20,
},

title:{
color:'#000',
fontSize:36,
fontWeight:'700',
lineHeight:46,
marginBottom:40,
},

italic:{
fontStyle:'italic',
},

label:{
color:'#000',
marginBottom:10,
fontSize:16,
fontWeight:'500',
},

inputContainer:{
flexDirection:'row',
alignItems:'center',

borderWidth:1,
borderColor:'#D9D9D9',

borderRadius:30,

paddingHorizontal:18,
height:58,
},

input:{
flex:1,
color:'#000',
marginLeft:10,
fontSize:16,
},

errorContainer:{
flexDirection:'row',
alignItems:'center',
marginTop:8,
marginLeft:5,
},

errorText:{
color:'red',
marginLeft:6,
fontSize:14,
},

button:{
height:58,
borderRadius:30,

justifyContent:'center',
alignItems:'center',

backgroundColor:'#FF4B11',

marginTop:25,
},

buttonText:{
color:'#fff',
fontSize:17,
fontWeight:'600',
},
});