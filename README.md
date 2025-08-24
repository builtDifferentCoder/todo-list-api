
pagination
    get the page
    get the limit
    skip->page-1*limit
    sort by
    sort order->asc?1:-1
    count total docs
    total pages->Math.ceil(total docs/limit)
    create a sort object 
    sort object[sort by]=sortOrder
    find the documents and set the sort, skip and limit

https://roadmap.sh/projects/todo-list-api