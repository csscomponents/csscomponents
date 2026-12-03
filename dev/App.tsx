import React, {useState} from 'react';
import { cssComponent } from '../lib';
import './App.css'
import styles from './styles.module.css'

const StyledDiv = cssComponent('div', styles.test, {
  _bgColor: '--background-color',
});

export function App() {
  const [bg, setBg] = useState('red');
  return (
    <>
      <StyledDiv
        _bgColor={bg}
        onClick={() => setBg(prev => prev === 'red' ? 'blue' : 'red')}
      >Click me to change colors</StyledDiv>
    </>
  )
};
