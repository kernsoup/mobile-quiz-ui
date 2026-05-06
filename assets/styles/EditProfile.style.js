import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFCE5D"
  },

  title: {
    fontSize: 28,
    color: "#2e2e2e",
    marginBottom: 30,
    textAlign: "center",
    fontFamily: "MainFont"
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    fontFamily: "MainFont"
  },

  button: {
    backgroundColor: "#A18CFE",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
    elevation: 12
  },

  buttonText: {
    fontSize: 18,
    fontFamily: "MainFont",
    color: "#fff"
  },

  error: {
  color: "#FF5252",
  marginBottom: 10,
  textAlign: "center"
},

    backButton: {
    position: "absolute",
    top: 50,
    left: 20
  },

  backArrow: {
    fontSize: 36,
    color: "#FFFFFF"
  }
});

export default styles;