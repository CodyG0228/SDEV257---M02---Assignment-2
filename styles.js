import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 70,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  planetItem: {
    fontSize: 18,
    paddingVertical: 15,
    width: "90%",
    textAlign: "center",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  textInputContainer: {
    alignSelf: "stretch",
    marginBottom: 30,
  },

  textInputLabel: {
    marginBottom: 4,
  },

  textInput: {
    backgroundColor: "white",
    height: 20,
    fontSize: 11,
  },
  searchContainer: {
    alignSelf: "stretch",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: "white",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 6,
    height: 40,
    paddingHorizontal: 12,
  },
  screenImage: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
    marginBottom: 15,
    alignSelf: "center",
  },
  headerWrapper: {
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  swipeItem: {
    paddingVertical: 16,
    width: "92%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  itemText: {
    fontSize: 18,
    textAlign: "center",
  },
  listContainer: {
    paddingHorizontal: 4,
    paddingBottom: 80,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 10,
    alignItems: "center",
    minWidth: "75%",
  },
  modalText: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 18,
  },
  detailContainer: {
    flex: 1,
    width: "100%",
  },
  detailName: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    width: "92%",
    alignSelf: "center",
    textAlign: "left",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  statGrid: {
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    width: "100%",
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 12,
    alignItems: "flex-start",
  },
  statLabel: {
    fontSize: 12,
    color: "#777",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
