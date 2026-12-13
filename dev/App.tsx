import React, {useState} from 'react';
import { cssComponent } from '../lib';
import './App.css'
import styles from './styles.module.css';

const StyledVarDiv = cssComponent('div', styles.varsTest, {
  _bgColor: '--background-color',
});

const StyledModuleDiv = cssComponent('div', styles.moduleTest, {
  $active: styles.moduleTestActive,
});

const StyledGlobalDiv = cssComponent('div', 'globalTest', {
  $active: 'globalTestActive',
});

const StyledWithoutVars = cssComponent('div', 'globalTest');

export function App() {
  const [bgVar, setBgVar] = useState('red');
  const [moduleActive, setModuleActive] = useState<boolean>(false);
  const [globalActive, setGlobalActive] = useState<boolean>(false);

  return (
    <>
      <div>
        <StyledVarDiv
          _bgColor={bgVar}
          onClick={() => setBgVar(prev => prev === 'red' ? 'blue' : 'red')}
        >
          Click me to change colors using CSS vars
        </StyledVarDiv>
      </div>
      <div>
        <StyledModuleDiv
          $active={moduleActive}
          onClick={() => setModuleActive(a => !a)}
        >
          Click me to change colors using CSS modules
        </StyledModuleDiv>
      </div>
      <div>
        <StyledGlobalDiv
          $active={globalActive}
          onClick={() => setGlobalActive(a => !a)}
        >
          Click me to change colors using global CSS
        </StyledGlobalDiv>
      </div>
      <StyledWithoutVars
        id="yes"
        onClick={() => console.log('clicked but no style changes')}
      >
        Styled with no style variables
      </StyledWithoutVars>
    </>
  )
};
