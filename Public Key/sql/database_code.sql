CREATE TABLE articles_categories(
	id int,
    category_name varchar(50)
);

alter table articles_categories add PRIMARY KEY (id);

create table articles(
    article_id int PRIMARY KEY not null AUTO_INCREMENT,
	article_title varchar(100) not null,
    article_content text not null,
    category int not null,
    FOREIGN KEY (category) REFERENCES articles_categories (id)
);



