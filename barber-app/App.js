import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import Home from './screens/Home';
import Agendamento from './screens/Agendamento';
import Barbearia from './screens/Barbearia';

const Stack = createNativeStackNavigator();

export default function App() {

return (

<NavigationContainer>

<Stack.Navigator
screenOptions={{
headerStyle:{
backgroundColor:"#111"
},
headerTintColor:"#fff",
headerTitleStyle:{
fontWeight:"bold",
fontSize: 25,
}
}}
>

<Stack.Screen name="Home" component={Home} />

<Stack.Screen name="Barbearia" component={Barbearia} />

<Stack.Screen name="Agendamento" component={Agendamento} />

</Stack.Navigator>

</NavigationContainer>

);

}