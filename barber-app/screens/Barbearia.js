import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';

export default function Barbearia({ route, navigation }) {

const { barbearia } = route.params;

const servicos = [
{ id:1, nome:"Corte masculino", preco:"R$40" },
{ id:2, nome:"Barba", preco:"R$25" },
{ id:3, nome:"Corte + Barba", preco:"R$60" }
];

return (

<View style={styles.container}>

<Image
source={{ uri: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1" }}
style={styles.imagem}
/>

<View style={styles.info}>

<Text style={styles.nome}>{barbearia}</Text>

<Text style={styles.avaliacao}>
⭐ 4.8 • 📍 1.2km
</Text>

<Text style={styles.tituloServico}>
Serviços
</Text>

<FlatList
data={servicos}
keyExtractor={(item)=> item.id.toString()}
renderItem={({item})=>(
<View style={styles.servico}>

<View>
<Text style={styles.servicoNome}>{item.nome}</Text>
<Text style={styles.servicoPreco}>{item.preco}</Text>
</View>

<TouchableOpacity
style={styles.botao}
onPress={()=> navigation.navigate("Agendamento",{servico:item.nome})}
>

<Text style={styles.botaoTexto}>
Agendar
</Text>

</TouchableOpacity>

</View>
)}
/>

</View>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f4f4f4"
},

imagem:{
width:"100%",
height:220
},

info:{
padding:20
},

nome:{
fontSize:24,
fontWeight:"bold"
},

avaliacao:{
marginTop:5,
color:"gray"
},

tituloServico:{
marginTop:20,
fontSize:18,
fontWeight:"bold"
},

servico:{
backgroundColor:"#fff",
padding:15,
borderRadius:10,
marginTop:10,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center"
},

servicoNome:{
fontWeight:"bold"
},

servicoPreco:{
color:"gray"
},

botao:{
backgroundColor:"#00a86b",
paddingVertical:8,
paddingHorizontal:15,
borderRadius:8
},

botaoTexto:{
color:"#fff",
fontWeight:"bold"
}

});