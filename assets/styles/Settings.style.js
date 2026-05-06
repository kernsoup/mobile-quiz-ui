import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center"
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontFamily: "MainFont"
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
    padding: 15,
    paddingRight: 20,
    paddingLeft: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 15
  },

  label: {
    fontSize: 18,
    fontFamily: "MainFont",
    color: "#fff"
  },

  section: {
    marginTop: 20
    },

    radioOptions: {
        flexDirection: "column",
    },

  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10
    },

  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10
    },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFD54F"
    },

  radioText: {
    color: "#fff",
    fontSize: 16,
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
});

export default styles;