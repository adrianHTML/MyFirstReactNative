import { StyleSheet, Text, View, TextInput, Button} from 'react-native';

export default function App() {
  return(
    <View style={styles.container}>
    <Text style={styles.texto}> Meu Larry safado </Text>

    <TextInput style={styles.input}
    placeholder="Meu primeiro app"
    />

    <Button title="Salvar">
     </Button>

    </View>
  );
}

const styles = StyleSheet.create({

  texto:{
    fontSize: 30,
    color: '#27F5F2'
  },

container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000"
  },

  input:{
    backgroundColor:'#C7C7C7',
    textAlign: "center",
    width: "60%",
    marginTop: 10,
    height: "5%",
    borderRadius: 4,
    color: "#821731"
  }

  

});
