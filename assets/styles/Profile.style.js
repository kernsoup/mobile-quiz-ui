import { StyleSheet } from "react-native";


export default StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F7DD7D"
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#A18CFE"
  },

  name: {
    fontSize: 26,
    color: "#373057",
    fontFamily: "MainFont"
  },

  email: {
    fontSize: 16,
    color: "#373057",
    marginBottom: 25,
    fontFamily: "MainFont"
  },

  statsContainer: {
    flexDirection: "row",
    marginBottom: 30
  },

  statBox: {
    alignItems: "center",
    marginHorizontal: 10,
    backgroundColor: "#FFE8BE",
    padding: 12,
    borderRadius: 15,
    width: 90
  },

  statNumber: {
    fontSize: 22,
    color: "#373057",
    fontFamily: "MainFont"
  },

  statLabel: {
    color: "#373057",
    fontSize: 12,
    marginTop: 4,
    fontFamily: "MainFont"
  },

  button: {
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

  backButton: {
    position: "absolute",
    top: 50,
    left: 20
  },

  backArrow: {
    fontSize: 36,
    color: "#FFFFFF"
  }
})