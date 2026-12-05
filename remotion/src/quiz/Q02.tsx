import React from 'react';
import {Quiz, quizLength, FPS} from './Quiz';
import spec from '../../../quiz/q02.json';
export const TOTAL = quizLength(spec);
export {FPS};
export const Q02: React.FC = () => <Quiz spec={spec} />;
