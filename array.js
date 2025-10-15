const array1 = [{id:1, name: "some"},
                {id:2, name: "jay"},
                {id:3, name: "john"}
]

const array2 = [{id:2, country: "USA"},
                {id:1, country: "INDIA"},
                {id:3, country: "CANADA"}]

const result = array1.map(obj => {
    const mergeArray = array2.find(item => item.id === obj.id)
    return {...obj, ...mergeArray}
})

console.log(result);
