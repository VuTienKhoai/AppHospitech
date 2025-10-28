import {TypeUserResponse} from './typeUser';

export interface TypeDoctor extends TypeUserResponse {
  idSpecialty?: string | null;
  nameSpecialty?: string | null;
  descriptionSpecialty?: string | null;
  position?: string | null;
  price?: number | null;
}
