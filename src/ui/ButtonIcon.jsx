import styled from "styled-components";

const ButtonIcon = styled.button`
  background: none;
  border: none;
  padding: 0.6rem;
  border-radius: var(--border-radius-sm);
  color: var(--color-grey-600);
  transition: all 0.3s;

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-grey-600);
    transition: all 0.3s;
  }

  &:hover:not(:disabled) {
    background-color: var(--color-grey-200);
  }

  &:hover:not(:disabled) svg {
    color: var(--color-grey-600);
  }
`;

export default ButtonIcon;

// import styled from "styled-components";

// const ButtonIcon = styled.button`
//   background: none;
//   border: none;
//   padding: 0.6rem;
//   border-radius: var(--border-radius-sm);
//   transition: all 0.2s;

//   &:hover {
//     background-color: var(--color-grey-100);
//   }

//   & svg {
//     width: 2.2rem;
//     height: 2.2rem;
//     color: var(--color-brand-600);
//   }
// `;

// export default ButtonIcon;
