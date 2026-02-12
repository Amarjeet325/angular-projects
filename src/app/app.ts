import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  users: any[] = [];
  user = { id: 0, name: '', email: '' };
  isEdit = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  // ✅ GET USERS
  fetchUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  // ✅ SUBMIT FORM (CREATE or UPDATE)
  submitForm() {
    if (this.isEdit) {
      this.userService.updateUser(this.user.id, this.user)
        .subscribe(() => {
          this.fetchUsers();
          this.resetForm();
        });
    } else {
      this.userService.createUser(this.user)
        .subscribe((res) => {
          this.users.push(res); // manually add (since fake API)
          this.resetForm();
        });
    }
  }

  // ✅ EDIT
  editUser(user: any) {
    this.user = { ...user };
    this.isEdit = true;
  }

  // ✅ DELETE
  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.users = this.users.filter(user => user.id !== id);
    });
  }

  // ✅ RESET
  resetForm() {
    this.user = { id: 0, name: '', email: '' };
    this.isEdit = false;
  }
}
