import styled from 'styled-components'

export const Button = styled.button`
  height: 25px;
  border: none;
  background-color: transparent;
  margin-left: 3px;
  color: ${props =>
    props.isBoldActive || props.isItalicActive || props.isUnderlineActive
      ? '#faff00'
      : '#f1f5f9'};
`
export const TextArea = styled.textarea`
  height: 63vh;
  width: 27vw;
  border-color: #334155;
  background-color: transparent;
  font-family: roboto;
  color: #f1f5f9;
  font-weight: ${props => (props.isBoldActive ? 'bold' : 'normal')};
  font-style: ${props => (props.isItalicActive ? 'italic' : 'normal')};
  text-decoration: ${props =>
    props.isUnderlineActive ? 'underline' : 'normal'};
`
