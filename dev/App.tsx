import React, { type PropsWithChildren, useState } from 'react';
import { cssComponent } from '../lib';
import './App.css'
import styles from './styles.module.css';

const Examples = cssComponent('div', styles.examples);

const CssVarDiv = cssComponent('div', styles.varsTest, {
  _bgColor: '--background-color',
  _outline: '--outline',
});

const CssModuleDiv = cssComponent('div', styles.moduleTest, {
  $active: styles.moduleTestActive,
});

const CssGlobalDiv = cssComponent('div', 'globalTest', {
  $active: 'globalTestActive',
});

const CssWithoutVars = cssComponent('div', 'globalTest');

function ExampleLinkComponent({
  to,
  children,
  className,
  onClick,
}: PropsWithChildren<{
  to: string;
  className?: string;
  onClick?: () => void;
}>) {
  return (
    <a
      href={to}
      className={'nativeLinkStyles ' + className}
      onClick={onClick}
    >
      {children}
    </a>
  );
};

const CssLink = cssComponent(ExampleLinkComponent, 'globalTest', {
  $hovered: 'globalTestActive',
});

export function App() {
  const [bgVar, setBgVar] = useState('red');
  const [moduleActive, setModuleActive] = useState<boolean>(false);
  const [globalActive, setGlobalActive] = useState<boolean>(false);
  const [hovered, setHovered] = useState<boolean>(false);

  return (
    <Examples>
      <CssVarDiv
        _bgColor={bgVar}
        _outline={bgVar === 'red' ? 'none' : 'lightgreen'}
        onClick={() => setBgVar(prev => prev === 'red' ? 'blue' : 'red')}
      >
        Click me to change colors using CSS vars
      </CssVarDiv>
      <CssModuleDiv
        $active={moduleActive}
        onClick={() => setModuleActive(a => !a)}
      >
        Click me to change colors using CSS modules
      </CssModuleDiv>
      <CssGlobalDiv
        $active={globalActive}
        onClick={() => setGlobalActive(a => !a)}
      >
        Click me to change colors using global CSS
      </CssGlobalDiv>
      <CssWithoutVars
        id="yes"
        onClick={() => console.log('clicked but no style changes')}
      >
        Styled with no style variables
      </CssWithoutVars>
      <CssLink
        to="#whatever"
        $hovered={hovered}
        onClick={() => setHovered(h => !h)}
      >
        Styled Link
      </CssLink>
    </Examples>
  )
};
