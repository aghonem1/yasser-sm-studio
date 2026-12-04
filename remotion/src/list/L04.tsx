import React from 'react';
import {List, listLength, FPS} from './List';
import spec from '../../../list/l04.json';
export const TOTAL = listLength(spec);
export {FPS};
export const L04: React.FC = () => <List spec={spec} />;
