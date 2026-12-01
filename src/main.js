import { DisplayPlant } from './ui.js';
import { getData, } from '../API/plantsAPI.js';
const plants = await getData()
DisplayPlant(plants)