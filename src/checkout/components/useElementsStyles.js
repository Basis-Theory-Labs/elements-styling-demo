import { alpha, useColorScheme, useTheme } from '@mui/material/styles';
import { gray } from '../../shared-theme/themePrimitives';

export const useElementsStyles = () => {
  const theme = useTheme();
  const { mode } = useColorScheme();

  return {
    base: {
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.fontWeightRegular,
      fontSize: theme.typography.body2.fontSize,
      lineHeight: theme.typography.body2.lineHeight,
      color: theme.colorSchemes[mode].palette.text.primary,
      '::placeholder': {
        color: alpha(gray[500], 0.7),
      },
      ':focus': {
        // color: theme.colorSchemes[mode].palette.primary.main,
      },
    },
    invalid: {
      color: theme.colorSchemes[mode].palette.error.main,
    },
    complete: {
      // color: theme.colorSchemes[mode].palette.success.main,
    },
    empty: {
      // color: theme.colorSchemes[mode].palette.text.disabled,
    },
  };
};
