import React from 'react';
import {List, listLength, FPS} from './List';
import spec from '../../../list/l08.json';
export const TOTAL = listLength(spec);
export {FPS};
export const L08: React.FC = () => <List spec={spec} />;
