import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function CardBarbearia({ nome, imagem, avaliacao, distancia, onPress }) {

return (

<TouchableOpacity style={styles.card} onPress={onPress}>

<Image
source={{ uri: imagem }}
style={styles.imagem}
/>

<View style={styles.info}>

<Text style={styles.nome}>{nome}</Text>

<Text style={styles.detalhes}>
⭐ {avaliacao} • 📍 {distancia}
</Text>

<Text style={styles.botao}>
Agendar horário
</Text>

</View>

</TouchableOpacity>

)

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#fff",
borderRadius:12,
marginBottom:15,
overflow:"hidden",
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:10,
elevation:5
},

imagem:{
width:"100%",
height:140
},

info:{
padding:15
},

nome:{
fontSize:18,
fontWeight:"bold"
},

detalhes:{
marginTop:5,
color:"gray"
},

botao:{
marginTop:10,
color:"#00a86b",
fontWeight:"bold"
}

});