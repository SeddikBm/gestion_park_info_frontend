import {Intervention} from './intervention';

export interface Ticket {
  id:number,
  reason:string,
  creationDate:Date,
  closingDate:Date,
  status:string,
  functionalUserFullName:string,
  materialInventoryNumber:string,
  interventions:Array<Intervention>
}
