create database users;

use users;

create table (
    id not null int, 
    firstname not null varchar(50),
    lastname not null varchar(50)
);

INSERT INTO users_info VALUES
(1, 'george', 'nikolaou'),
(2, 'maria', 'ioannou'),
(3, 'nikitas', 'basiliou');