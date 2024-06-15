import React, { type InputHTMLAttributes, type LegacyRef } from 'react';

import { Container, InputStyled, InputValue } from './styles';

interface IInputRadioProps extends InputHTMLAttributes<HTMLInputElement> {
  innerRef: LegacyRef<HTMLInputElement>;
  value: string;
}

const InputRadio: React.FC<IInputRadioProps> = ({
  innerRef,
  value,
  ...rest
}) => {
  return (
    <Container>
      <InputStyled {...rest} ref={innerRef} type="radio" value={value} />
      <InputValue>{value.toUpperCase()}</InputValue>
    </Container>
  );
};

export default InputRadio;
