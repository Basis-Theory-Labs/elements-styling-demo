import * as React from 'react';
import Box from '@mui/material/Box';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import {
  CardExpirationDateElement,
  CardNumberElement,
  CardVerificationCodeElement,
  // useBasisTheory,
} from '@basis-theory/react-elements';
import { styled } from '@mui/material/styles';
import { useElementsStyles } from './useElementsStyles';

const FormGrid = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

export default function CardForm(props) {
  const [cardBrand, setCardBrand] = React.useState();

  const cardNumberRef = React.useRef(null);
  const cardCvvRef = React.useRef(null);
  const cardNameRef = React.useRef(null);
  const cardExpRef = React.useRef(null);

  // const { bt } = useBasisTheory();

  const elementStyles = useElementsStyles();

  const handleCardNumberChange = (event) => {
    setCardBrand(event.cardBrand);
    if (event.complete) {
      cardCvvRef.current.focus();
    }
  };

  const handleCardVerificationCodeChange = (event) => {
    if (event.complete) {
      cardNameRef.current.focus();
    }
  };

  // const submit = async () => {
  //   try {
  //     const intent = await bt?.tokenIntents.create({
  //       type: 'card',
  //       data: {
  //         number: cardNumberRef.current,
  //         expiration_month: cardExpRef.current.month(),
  //         expiration_year: cardExpRef.current.year(),
  //         cvc: cardCvvRef.current,
  //       }
  //     });
  //     // TODO post the intent object to your backend
  //   } catch (error) {
  //     console.error(error);
  //   }
  // }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          gap: 2,
        }}
      >
        <FormGrid sx={{ flexGrow: 1 }}>
          <FormLabel htmlFor="card-number" required>
            Card number
          </FormLabel>
          <OutlinedInput
            id="card-number"
            size="small"
            inputRef={cardNumberRef}
            inputComponent={CardNumberElement}
            inputProps={{
              style: elementStyles,
            }}
            placeholder="0000 0000 0000 0000"
            sx={{ '& *': { width: '100%' } }}
            onChange={handleCardNumberChange}
          />
        </FormGrid>
        <FormGrid sx={{ maxWidth: '20%', minWidth: 60 }}>
          <FormLabel htmlFor="cvv" required>
            CVV
          </FormLabel>
          <OutlinedInput
            id="cvv"
            size="small"
            inputRef={cardCvvRef}
            placeholder={cardBrand === 'american-express' ? '1234' : '123'}
            inputComponent={CardVerificationCodeElement}
            sx={{ '& *': { width: '100%' } }}
            inputProps={{
              cardBrand,
              style: elementStyles,
            }}
            onChange={handleCardVerificationCodeChange}
          />
        </FormGrid>
      </Box>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <FormGrid sx={{ flexGrow: 1 }}>
          <FormLabel htmlFor="card-name" required>
            Name
          </FormLabel>
          <OutlinedInput
            id="card-name"
            inputRef={cardNameRef}
            autoComplete="card-name"
            placeholder="John Smith"
            size="small"
          />
        </FormGrid>
        <FormGrid sx={{ flexGrow: 1 }}>
          <FormLabel htmlFor="card-expiration" required>
            Expiration date
          </FormLabel>
          <OutlinedInput
            id="card-expiration"
            size="small"
            inputRef={cardExpRef}
            inputComponent={CardExpirationDateElement}
            inputProps={{
              style: elementStyles,
            }}
            sx={{ '& *': { width: '100%' } }}
          />
        </FormGrid>
      </Box>
    </>
  );
}
