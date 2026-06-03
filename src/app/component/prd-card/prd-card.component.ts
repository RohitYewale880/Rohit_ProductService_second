import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-prd-card',
  templateUrl: './prd-card.component.html',
  styleUrls: ['./prd-card.component.scss']
})
export class PrdCardComponent implements OnInit {

  prddata! : Array<Iproduct>
  constructor(
    private prdservice : ProductService,
    private snkabar : SnakbarService,
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.prdservice.getdata().subscribe(res => {
      this.prddata = res
    })
  }

  trackbyfun(index : number, prd : Iproduct){
    return prd.id
  }

  onRemove(id : string){
    this.matdilog.open(GetconfirmComponent,{
      width : '500px',
      disableClose : true,
      data : `Are you sure do you want to remove this product whose id is ${id}`
    }).afterClosed().subscribe(res => {
      if(res){
        this.prdservice.Removeproduct(id).subscribe({
          next : res =>{
            this.snkabar.OpenSsnakbar(res.msg)
          },
          error : err => {
            console.log(err);
          }
        })
      }
    })
  }

  onEdit(prd : Iproduct){
    this.prdservice.EditPorductsub$.next(prd)
  }
}
