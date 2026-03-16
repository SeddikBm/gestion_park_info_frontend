import {Intervention} from './intervention';

export interface Ticket {
  id:number,
  subject:string,
  description:string,
  creationDate:Date,
  closingDate:Date,
  status:string,
  functionalUserFullName:string,
  divisionName:string,
  interventions:Array<Intervention>
}
