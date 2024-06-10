import React, {
  type InputHTMLAttributes,
  useState,
  useCallback,
  type LegacyRef,
} from 'react';
import { type IconBaseProps } from 'react-icons';
import { FiEye, FiEyeOff } from 'react-icons/fi';

import {
  Container,
  InputContent,
  InputStyled,
  ButtonEye,
  Error,
} from './styles';

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ComponentType<IconBaseProps>;
  error?: string;
  innerRef: LegacyRef<HTMLInputElement>;
}

const Input: React.FC<IInputProps> = ({
  innerRef,
  icon: Icon,
  error,
  type,
  disabled,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleInputFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleInputBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  const handlePasswordVisible = useCallback(() => {
    setIsPasswordVisible(!isPasswordVisible);
  }, [isPasswordVisible]);

  return (
    <Container>
      <InputContent
        $isFocused={isFocused}
        $isError={!!error}
        $isDisabled={!!disabled}
      >
        {Icon !== undefined && <Icon size={20} />}

        <InputStyled
          {...rest}
          ref={innerRef}
          type={
            type === 'password' && isPasswordVisible && !disabled
              ? 'text'
              : type
          }
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          disabled={disabled}
        />

        {type === 'password' && !disabled && (
          <ButtonEye type="button" onClick={handlePasswordVisible}>
            {isPasswordVisible ? <FiEye size={20} /> : <FiEyeOff size={20} />}
          </ButtonEye>
        )}
      </InputContent>

      {error && <Error>* {error}</Error>}
    </Container>
  );
};

export default Input;
