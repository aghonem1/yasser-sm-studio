import React from 'react';
import {List, listLength, FPS} from './List';
import spec from '../../../list/l05.json';
export const TOTAL = listLength(spec);
export {FPS};
export const L05: React.FC = () => <List spec={spec} />;
