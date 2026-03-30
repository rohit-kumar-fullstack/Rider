import React, { memo } from 'react';
import { StyleSheet, Dimensions, Pressable, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../Constant/Color';

const { width } = Dimensions.get('window');

interface HeaderProps {
  showDrawer?: boolean;
  showIcons?: boolean;
  setModalVisible?: any;
  modalVisible?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  setModalVisible,
}) => {
  const insets = useSafeAreaInsets();

  const handleFocus = () => {
    setModalVisible(true);
  };

  return (
    <>
      <LinearGradient
        pointerEvents="none"
        colors={[
          'rgba(255,255,255,0.95)',
          'rgba(255,255,255,0.6)',
          'rgba(255,255,255,0)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.overlay, { paddingTop: insets.top }]}
      />

      <Pressable onPress={handleFocus} style={styles.input}>
        <Text style={{ color: colors.black, fontSize: 15 }}>Search Users...</Text>
      </Pressable>

    </>
  );
};

export default memo(Header);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    zIndex: 10,
  },
  row: {
    position: 'absolute',
    top: 0,
    width,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 11,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 8,
  },
  input: {
    width: '90%',
    height: 40,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    position: 'absolute',
    top: 35,
    left: 16,
    zIndex: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  }
});