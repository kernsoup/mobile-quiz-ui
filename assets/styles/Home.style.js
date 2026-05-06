import { StyleSheet } from "react-native";


const light = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  menuButton: {
    position: "absolute",
    top: 50,
    left: 20
  },

  menuText: {
    fontSize: 30,
    color: "#fff"
  },

  menu: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 250,
    height: "100%",
    backgroundColor: "#A18CFE",
    paddingTop: 80,
    paddingHorizontal: 20,
  },

  menuTitle: {
    fontSize: 24,
    color: "#fff",
    marginBottom: 20,
    fontFamily: "MainFont"
  },

  menuItem: {
    paddingVertical: 15
  },

  menuItemText: {
    color: "#fff",
    fontSize: 18,
    marginVertical: 10,
    fontFamily: "MainFont"
    },

  title: {
    fontSize: 36,
    color: "#2E2E2E",
    marginBottom: 30,
    fontFamily: "MainFont"
  },

  startButton: {
    backgroundColor: "#F7DD7D",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 12
  },

  buttonText: {
    color: "#2E2E2E",
    fontSize: 18,
    fontFamily: "MainFont"
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    zIndex: 1
  }
})

const dark = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  menuButton: {
    position: "absolute",
    top: 50,
    left: 20
  },

  menuText: {
    fontSize: 30,
    color: "#fff"
  },

  menu: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 250,
    height: "100%",
    backgroundColor: "#A18CFE",
    paddingTop: 80,
    paddingHorizontal: 20,
  },

  menuTitle: {
    fontSize: 24,
    color: "#fff",
    marginBottom: 20,
    fontFamily: "MainFont"
  },

  menuItem: {
    paddingVertical: 15
  },

  menuItemText: {
    color: "#fff",
    fontSize: 18,
    marginVertical: 10,
    fontFamily: "MainFont"
    },

  title: {
    fontSize: 36,
    color: "#fff",
    marginBottom: 30,
    fontFamily: "MainFont"
  },

  startButton: {
    backgroundColor: "#F7DD7D",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 12
  },

  buttonText: {
    color: "#2E2E2E",
    fontSize: 18,
    fontFamily: "MainFont"
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    zIndex: 1
  }
})

export default {"true": dark, "false": light}