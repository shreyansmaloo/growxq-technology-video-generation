import React from 'react';
import { C, sans } from '../../lib/ui';
import { Rise } from '../../lib/soft';
import { ST, TOTAL } from '../kit';
import { Mark, Step, Win } from '../screens';

export const S7: React.FC = () => {
  const s = ST(7);
  return (
    <>
      <Win n={7}>
        <Mark n={7} at={s[0] + 1.8} until={s[1] - 0.15} r={[470, 527, 1010, 46]} />
        <Rise at={s[0] + 2.05} until={s[1] - 0.3} style={{ position: 'absolute', right: 24, top: 505, background: C.white, border: `1.5px solid ${C.line}`, borderRadius: 14, padding: '10px 18px', fontFamily: sans, fontWeight: 500, fontSize: 26, color: C.ink }}>Wrong: it’s 27</Rise>
      </Win>
      <Step n={1} until={TOTAL(7) + 0.2}>Ask ChatGPT</Step>
    </>
  );
};
