import React from 'react';
import {List, listLength, FPS} from './List';
import spec from '../../../list/l07.json';
export const TOTAL = listLength(spec);
export {FPS};
export const L07: React.FC = () => <List spec={spec} />;
