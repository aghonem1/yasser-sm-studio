import React from 'react';
import {Quiz, quizLength, FPS} from './Quiz';
import spec from '../../../quiz/q03.json';
export const TOTAL = quizLength(spec);
export {FPS};
export const Q03: React.FC = () => <Quiz spec={spec} />;
