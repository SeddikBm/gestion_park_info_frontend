import {MaterialDetail} from './materialDetail';

export interface Material{
  id:number,
  imageUrl:string;
  inventoryNumber:string,
  category:string,
  inStock:boolean,
  divisionName:string,
  serialNumber:string,
  aquisitionDate:Date;
  warrantyEndDate:Date;
  healthStatus:string;
  materialDetailDTOS:Array<MaterialDetail>;
}

