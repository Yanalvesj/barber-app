import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { useState } from 'react';
import CardBarbearia from '../components/CardBarbearia';

export default function Home({ navigation }) {

const [busca,setBusca] = useState("");

const barbearias = [

{
id:1,
nome:"Barbearia do João",
avaliacao:4.8,
distancia:"1.2km",
imagem:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1"
},

{
id:2,
nome:"Barbearia Central",
avaliacao:4.7,
distancia:"800m",
imagem:"https://images.unsplash.com/photo-1517832606299-7ae9b720a186"
},

{
id:3,
nome:"Barbearia Elite",
avaliacao:4.9,
distancia:"2km",
imagem:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
}

]

const barbeariasFiltradas = barbearias.filter(barbearia =>
barbearia.nome.toLowerCase().includes(busca.toLowerCase())
)

return (

<View style={styles.container}>

<View style={styles.header}>

<Text style={styles.logo}>
Barber App 💈
</Text>

<Text style={styles.subtitulo}>
Encontre e agende seu corte
</Text>

<TextInput
style={styles.busca}
placeholder="Buscar barbearia..."
value={busca}
onChangeText={setBusca}
/>

</View>

<FlatList
data={barbeariasFiltradas}
keyExtractor={(item)=> item.id.toString()}
renderItem={({item})=>(
<CardBarbearia
nome={item.nome}
imagem={item.imagem}
avaliacao={item.avaliacao}
distancia={item.distancia}
onPress={()=> navigation.navigate("Agendamento",{barbearia:item.nome})}
/>
)}
/>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f4f4f4"
},

header:{
padding:25,
backgroundColor:"#111",
borderBottomLeftRadius:20,
borderBottomRightRadius:20,
marginBottom:15
},

logo:{
fontSize:28,
fontWeight:"bold",
color:"#fff"
},

subtitulo:{
color:"#ccc",
marginTop:5,
marginBottom:15
},

busca:{
backgroundColor:"#fff",
padding:10,
borderRadius:10
}

});