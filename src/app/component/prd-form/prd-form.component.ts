import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-form',
  templateUrl: './prd-form.component.html',
  styleUrls: ['./prd-form.component.scss']
})
export class PrdFormComponent implements OnInit {

  isineditmode : boolean = false
  @ViewChild('prdform') prdform! :NgForm
  editobj! : Iproduct
  constructor(
    private prdservice : ProductService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.patchform()
  }

  Addproduct(){
    if(this.prdform.valid){
      let newobj : Iproduct = {
        ...this.prdform.value, id : Date.now().toString()
      }
      this.prdservice.AddProduct(newobj).subscribe({
        next : res =>{
          this.snakbar.OpenSsnakbar(res.msg)
          this.prdform.reset()
        },error: err => {
          console.log(err);
        }
      })
    }
  }

  patchform(){
    this.prdservice.EditPorductsub$.subscribe(res => {
      this.prdform.form.patchValue(res)
      this.editobj = res
      this.isineditmode = true
    })
  }

  Updateproduct(){
    if(this.prdform.valid){
      let updated_obj : Iproduct = {
        ...this.prdform.value, id : this.editobj.id
      }
      this.prdservice.Updateproduct(updated_obj).subscribe({
        next : res =>{
          this.snakbar.OpenSsnakbar(res.msg)
          this.prdform.reset()
          this.isineditmode = false
        },error: err => {
          console.log(err);
        }
      })
    }
  }
}
