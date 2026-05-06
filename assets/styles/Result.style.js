import { StyleSheet } from "react-native";


export default StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#81C784"
  },

  title: {
    fontSize: 30,
    color: "#2E2E2E",
    fontFamily: "MainFont",
  },

  score: {
    fontSize: 50,
    color: "#2E2E2E",
    fontFamily: "MainFont",
    marginVertical: 20
  },

  button: {
    backgroundColor: "#F7DD7D",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 12
  },

  buttonText: {
    fontSize: 18,
    fontFamily: "MainFont",
    color: "#333"
  }
})