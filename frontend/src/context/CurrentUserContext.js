import { createContext } from 'react';

export const CurrentUserContext = createContext({
  name: 'Elise',
  email: 'example@test.com',
});
