import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';
import { styled } from '@mui/material/styles';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import {
  TextElement,
  // useBasisTheory
} from '@basis-theory/react-elements';
import { useElementsStyles } from './useElementsStyles';

const FormGrid = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

export default function BankForm(props) {
  // Refs to get access to the Elements instance
  const routingNumberRef = React.useRef(null);
  const accountNumberRef = React.useRef(null);

  // const { bt } = useBasisTheory();

  const elementStyles = useElementsStyles();

  // const submit = async () => {
  //   try {
  //     const intent = await bt?.tokenIntents.create({
  //       type: 'bank',
  //       data: {
  //         routing_number: routingNumberRef.current,
  //         account_number: accountNumberRef.current,
  //       },
  //     });
  //     // TODO post the intent object to your backend
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Alert severity="warning" icon={<WarningRoundedIcon />}>
        Your order will be processed once we receive the funds.
      </Alert>
      <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
        Bank account
      </Typography>
      <Typography variant="body1" gutterBottom>
        Please transfer the payment to the bank account details shown below.
      </Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Bank:
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
          Mastercredit
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <FormGrid sx={{ flexGrow: 1, width: { xs: '100%', md: 'auto' } }}>
          <FormLabel htmlFor="routing-number" required>
            Routing number:
          </FormLabel>
          <OutlinedInput
            id="routing-number"
            size="small"
            inputRef={routingNumberRef}
            inputComponent={TextElement}
            inputProps={{
              style: elementStyles,
              mask: [
                /\d/u,
                /\d/u,
                /\d/u,
                /\d/u,
                ' ',
                /\d/u,
                /\d/u,
                /\d/u,
                /\d/u,
                ' ',
                /\d/u,
              ],
              transform: /\s/u,
            }}
            placeholder="1234 5678 9"
            sx={{ '& *': { width: '100%' } }}
          />
        </FormGrid>
        <FormGrid sx={{ flexGrow: 1 }}>
          <FormLabel htmlFor="card-number" required>
            Account number:
          </FormLabel>
          <OutlinedInput
            id="account-number"
            size="small"
            inputRef={accountNumberRef}
            inputComponent={TextElement}
            inputProps={{
              style: elementStyles,
            }}
            placeholder="123456789"
            sx={{ '& *': { width: '100%' } }}
          />
        </FormGrid>
      </Box>
    </Box>
  );
}
