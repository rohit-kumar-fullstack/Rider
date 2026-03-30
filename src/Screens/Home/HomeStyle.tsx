import { Dimensions, StyleSheet } from 'react-native';
import { colors, FontsFamily } from '../../Constant/AllImports';
const { height } = Dimensions.get("screen")
const HomeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  map: { flex: 1, marginTop: -height * 0.02 },
  loader: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.4)',
  },

  errorContainer: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },

  calloutCard: {
    width: 150,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  calloutImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 5,
  },

  bottomCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    elevation: 5,
  },
  bottomImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  name: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  email: {
    fontSize: 12,
    color: '#666',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
});
export default HomeStyle;
