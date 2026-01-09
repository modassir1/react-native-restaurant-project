# Working with Expo CLI, Expo Router, Stack and Tabs (Complete Flow)

Jab hum Expo CLI se React Native ka project create karte hain, to Expo by default hume ek modern setup deta hai jisme Expo Router already configured hota hai. Expo Router ka sabse important concept ye hai ki ye file-based routing use karta hai, matlab hum manually routes define nahi karte, balki folder aur file ka structure hi decide karta hai ki kaunsa screen kis route par open hoga.

Project create hone ke baad kaafi extra demo files hoti hain jo real project ke liye useful nahi hoti. Isliye Expo ne ek command diya hota hai `npm run reset-project`. Is command ko run karne se project bilkul clean ho jata hai aur sirf minimum required structure bachta hai. Iske baad hum `npm run start` run karte hain, jisse terminal me ek URL aur QR code milta hai. Us QR code ko Expo Go app se scan karne par app direct mobile par run ho jata hai.

Styling ke liye hum NativeWind use karte hain, jo React Native ke liye Tailwind CSS jaisa kaam karta hai. NativeWind hume traditional `StyleSheet` ki jagah utility classes likhne deta hai. Iska setup NativeWind ke official docs me step-by-step diya hota hai, jise follow karke easily install kiya ja sakta hai.

Ab jab app run hoti hai, to technically sabse pehle Expo internally ek `App.tsx` file se app start karta hai, lekin ye file hume dikhai nahi deti. Developer ke liye real entry point `app/_layout.tsx` hota hai. Ye `_layout.tsx` ek wrapper hota hai jo decide karta hai ki app ke andar screens kaise open hongi aur navigation ka structure kya hoga. Yahin par hum Stack, Tabs ya Drawer jaise navigation systems define karte hain.

Stack navigation mobile apps ka basic navigation system hota hai, jisme ek screen doosri screen ke upar open hoti hai aur back button press karne par pichli screen dikhti hai. Isi concept ko hum `Stack` ke through implement karte hain. Jab hum `app/_layout.tsx` ke andar Stack use karte hain, to hum batate hain ki kaunsi screen pehle aayegi aur kaunsi uske baad.

Normally app open hone par `app/index.tsx` sabse pehle load hoti hai, kyunki `index.tsx` root route ko represent karti hai. Ye screen aksar splash screen, welcome screen ya redirect ke liye use hoti hai. Isi screen se hum user ko aage ke sections me navigate karte hain, jaise main app ke tabs me.

Jab hum app ke andar `(tabs)` naam ka folder banate hain, to Expo Router is folder ko ek Route Group ke roop me treat karta hai. Brackets ka matlab hota hai ki ye folder URL ka hissa nahi banega. Matlab agar hum `(tabs)` folder ke andar `home.tsx` file rakhte hain, to route `/home` hoga, na ki `/tabs/home`. `(tabs)` sirf structure aur navigation ko logically group karne ke liye hota hai, taaki hum samajh sakein ki ye app ka tab-based section hai.

`(tabs)` folder ke andar jo `_layout.tsx` hoti hai, wahi bottom tab navigation define karti hai. Is file me hum `Tabs` component use karke batate hain ki bottom navigation me kaun-kaun se screens dikhenge. Jaise hi user kisi aise route par navigate karta hai jo `(tabs)` ke andar hai, Expo Router automatically pehle `(tabs)/_layout.tsx` ko load karta hai aur phir us specific screen ko dikhata hai.

Iska matlab ye hua ki jab hum `index.tsx` se `router.push("/home")` likhte hain, to Expo Router `home.tsx` file dhundhta hai. Kyunki ye file `(tabs)` folder ke andar hoti hai, isliye pehle tabs layout activate hota hai aur uske baad home screen open hoti hai. Hume kabhi manually `(tabs)` route call karne ki zarurat nahi padti, Expo Router khud hi parent layout ko handle kar leta hai.

Isi tarah `setting.tsx` aur `profile.tsx` bhi tabs ke andar alag-alag screens ban jaati hain aur bottom navigation me automatically available ho jaati hain, bas shart ye hai ki `Tabs.Screen` ka name aur file ka naam same ho.

Is poore flow ko samajhne ke baad ek simple si baat clear ho jaati hai: Expo Router me routing aur navigation ka control humare folder aur file structure ke haath me hota hai. `_layout.tsx` wrapper hota hai, Stack screen-to-screen navigation handle karta hai aur `(tabs)` jaise route groups app ke logical sections ko organise karte hain, bina URL ko messy banaye.


i have installed npm i @expo/vector-icons for icons.

Now i am desiging for home route.
✅ SafeAreaView kya karta hai?

Ye automatically:

Top se safe padding add karta hai

Bottom se safe padding add karta hai

Left / Right bhi handle karta hai (notch phones)
import { SafeAreaView } from "react-native-safe-area-context"; always import from here. it is a wrapper as well


i have installed formik package for validation of form 
npm i expo blur

scrollview and use one flatlist which enalbe to scroll propper in horizental 