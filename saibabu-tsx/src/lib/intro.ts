import { createContext, useContext } from 'react';

/** `ready` flips to true the moment the preloader curtain starts lifting,
 *  so the hero entrance is choreographed as a continuation of the intro. */
export const IntroContext = createContext({ ready: false });
export const useIntro = () => useContext(IntroContext);
