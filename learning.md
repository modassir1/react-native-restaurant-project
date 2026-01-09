# working with expo cli.
# 1. How to create project and setup ?
you can go with react-native main docs or expo you will see there one command to install it. after that you have to visit native-wind docs then you will see all step you have to follow as mentions there.

After creating project you will see it comes unnecessary thing which is not imporatant for these project. so i want very clearly project then you need to do one thing here...

## see the package.json here is one command reset-project so u have to hit this one in your terminal npm run reset-project then it delete all extra thing and give you very clean project.  then all set now you have to run on the npm run start and one more coommand it will suggest you. 

# Need to install native-wind as well :- Native-wind is styling library that let you write styles for react-native using tailwind-css. insted of traditional styling.

# YOu have to download the expo application from the playstore and hit the url which was coming from your terminal of native. or scanning by QR code it will show up on your phone. 


# (NOTE) it works also file based routing, and when after all setup you when u try to navigate other route then it can be navigate, the resason is it default make all files with tsx file.. so thats why you will you give /setting then it will not navigate you have to give all route like this :- /setting/index then it will navigate it only works with typescript. but it will same work as u have been doing with jsx.  

# Now you will see stack in the _layout.tsx what is that stack ?
Ye ek screen navigation system hota hai. mobile apps me scree ek ke uper ek open hoti hai. back button click krne se wo pichli tab open krta hia.
_layout.tsx React Native me wrapper hai:

App ke andar screens ko kaise dikhana hai ye decide karta hai
Yahan pe Stack, Tabs, Drawer define kar sakte ho

# when you create (tabs) then it does not treat as a toure because () this ignore for route. this is mostly use for tab navigation /app/(tabs)/_layout.jsx/ here we declared all route for navigation, just like what i want to show on the bottom of navigation


