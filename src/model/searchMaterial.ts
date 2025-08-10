import {MaterialDetail} from './materialDetail';

export interface SearchMaterial{
  inventoryNumber:string,
  category:string,
  inStock:boolean,
  divisionName:string,
  healthStatus:string;
  acquisitionDateFrom:Date;
  acquisitionDateTo:Date;
  warrantyEndDateFrom:Date;
  warrantyEndDateTo:Date
}
