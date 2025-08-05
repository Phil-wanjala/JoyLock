import React from 'react';
import { TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface AppIconProps {
  onPress: () => void;
  color?: string;
}

const AppIcon: React.FC<AppIconProps> = ({ onPress, color = 'black' }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <MaterialCommunityIcons name="bell-circle" size={35} color={color} />
    </TouchableOpacity>
  );
};

export default AppIcon;
