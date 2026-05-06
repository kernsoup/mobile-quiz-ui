import { StyleSheet } from "react-native";


export default StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#FFCE5D"
  },

  question: {
    fontSize: 26,
    color: "#2E2E2E",
    fontFamily: "MainFont",
    marginBottom: 20,
    textAlign: "center"
  },

  option: {
    backgroundColor: "#8B9F5B",
    padding: 15,
    marginVertical: 8,
    borderRadius: 15,
    elevation: 12
  },

  optionText: {
    color: "#2E2E2E",
    fontSize: 18,
    textAlign: "center",
    fontFamily: "MainFont"
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 12
  },

  image: {
    width: 200,
    height: 200,
    marginTop: 10,
  },

  grid: {
    marginTop: 15
  }

})