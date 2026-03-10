import { View, Text, Button, StyleSheet } from 'react-native';

export default function Agendamento({ route }) {

const { barbearia } = route.params;

const horarios = [
"09:00",
"10:00",
"11:00",
"13:00",
"14:00",
"15:00"
]

return (

<View style={styles.container}>

<Text style={styles.titulo}>Agendar horário</Text>

<Text style={styles.barbearia}>{barbearia}</Text>

<Text style={styles.subtitulo}>Escolha um horário:</Text>

{horarios.map((hora,index)=>(
<Button
key={index}
title={hora}
onPress={()=> alert(`Horário ${hora} agendado!`)}
/>
))}

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
justifyContent:"center"
},

titulo:{
fontSize:28,
fontWeight:"bold",
marginBottom:10
},

barbearia:{
fontSize:20,
marginBottom:20
},

subtitulo:{
fontSize:18,
marginBottom:10
}

});