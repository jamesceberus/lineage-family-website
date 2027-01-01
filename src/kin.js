// Relationships from the Ancestry family groups. IDs are stored as source references.
// Each row starts with the relative on this line, then the co-parent, then their children.
const branches6=`
924 Catherine McDonnell 1917-1998|923 Raymond Peter Sullivan Jr. 1913-2001|922 Raymond Peter Sullivan III 1941-2020|921 Maureen Sullivan 1945-2003|920 Sheila Ann Sullivan 1949-2016|919 Kevin P. Sullivan 1952-2016|918 Karen Sullivan 1955|917 Sean Noel Sullivan 1957-2003
915 James Francis McDonnell Jr. 1918-2009|887 Frances Louise Oberteuffer 1924-2006|886 James F. McDonnell 1948|885 George McDonnell 1949-2023|884 Reece McDonnell 1951|882 L. Fayre McDonnell 1955|877 David Randall McDonnell 1957|878 Mark Dewar McDonnell 1958|876 Amy Frances McDonnell 1963
908 Anne McDonnell 1919-1996|731 Deane Johnson 1913-1999
907 Charlotte McDonnell 1920-1985|861 Richard Lewis Harris 1920-1994|860 Richard L. Harris Jr. 1944|859 Megan Harris 1945|858 Laurie Harris 1947-1974
895 Thomas Murray McDonnell 1922-1991|848 Marjorie Nell Flanigan 1925|847 Patricia McDonnell 1951|846 Michael McDonnell 1952|845 Megan McDonnell 1954|844 Stephen Murray McDonnell 1955|843 Marjorie McDonnell 1956|842 Anna McDonnell 1958|841 Terrence Peter McDonnell 1960|840 Martha Mimi Norreen McDonnell 1962-1981|839 Andrew B McDonnell 1967
894 Charles Edward McDonnell 1923-1989|823 Mary Frances Breeding 1924-2003|822 Charles Edward McDonnell Jr. 1948-1989|821 Mary Kathryn McDonnell 1953-2023|820 Margaret Mary McDonnell 1958
906 Gerard Joseph McDonnell 1925-1991|808 Martha Hook 1948
910 Genevieve McDonnell 1926-1990|807 George Kramer Bissell 1926|806 Genevieve Bissell 1956
914 Morgan Francis McDonnell 1927-2003|802 Hazel Anne Ford 1930-2017|801 Morgan Francis McDonnell Jr. 1952-2021|800 Muffy Anne McDonnell 1953-2024|799 James Ford McDonnell 1955|798 Peter Sean McDonnell 1957|797 Mary Sheila McDonnell 1957|796 David William McDonnell 1958
913 Sheila McDonnell 1928-2008|766 Richard Donnell Collins 1908-1984
940 Mary McDonnell 1929-2025|941 George Francis Murnane 1917-1992|945 George Murnane III 1958|939 Alexandra Murnane 1959|938 Marianna McDonnell Murnane 1963|937 Edith Pinkney Murnane 1964
911 Margaret Mary McDonnell 1933-2018|756 Robert Joseph Murphy 1928-2021|755 Robert Joseph Murphy Jr. 1957|753 Margaret Mary Murphy 1958|754 Sheila Ann Murphy 1958|752 James F McDonnell Murphy 1960|751 Charlotte Tommins Murphy 1963|750 Lisa A Murphy 1972
909 Sean P. McDonnell 1934-1968|739 Sandra Peabody Dixon 1939-2024|12513952177 Sean McDonnell 1963|12513953384 Michela McDonnell 1964|736 Alexandra McDonnell 1966
1014 Paul Kevin Hennessy CFC 1932-2020
1130 Mary Veronica Ryan 1922-2020|1215 Godfrey James Larson 1920-2006|1522 James Larson 1953|1523 Tiffany Marie Larson 1960
1129 Bridget Catherine Ryan 1922-2007|1216 John F. Rynne 1920|402577717012 John Rynne|402577717011 Francis Rynne|1525 Kathleen Rynne
1131 Theresa Ryan 1926-2024|1214 David Hinkley 1925
`
const second6=`
1523|1524 Troy Marcus Purington
945|944 Gretchen Barlow Alexander 1961|943 George Murnane IV 1992-2018|942 Anna-Barlow Alexander Murnane 1996|400181661168 John Pinkney Murnane 2001
939|928 Christopher Dehli Hillyer 1958|927 Whitney McDonnell Hillyer 1986|926 Peter North Hillyer 1990|925 Margot Murnane Hillyer 1992
938|933 Herbert Ludlam Smith IV 1959|932 Samantha George Smith 1988|931 Morgan McDonnell Smith 1989|930 Herbert L. Smith V 1989|929 Christopher James Smith 1995
922|892 Margaret Dooley
921|888 Robert Brookman 1942-2020
918|2202 Carlton Beckstead
884|883 Sandy Parks Boettcher 1951|26656091875 Sabrina McDonnell
882|881 William Atchley Mynatt Jr. 1955|880 Wade Atchley Mynatt III 1985|879 George McDonnell Mynatt 1987|958 Henry Crockett Mynatt 1991
877|402137544796 Hollister Harrower Gignoux 1962
878|959 Heather Lynn Short 1963|960 Reed Thomas McDonnell 1995|13084623062 Claire McDonnell 1997|13084624849 Jeffrey McDonnell 2003
876|875 Edwin Robeson MacKethan IV 1963|961 Tristian James MacKethan 1995|962 Frances Reece MacKethan 1998|963 Christopher Dewar Heard MacKethan 2001
860|857 Villette Keber|856 Richard L. Harris 1972|855 Morgan Harris 1974
859|851 Walter B. Davis 1941
847|12788344392 Simon Pearce|12788344372 Andrew Pearce 1981|12788344373 Adam Pearce 1984|12788344374 David Pearce 1986|834 Kevin Pearce 1988
846|833 Sydney Stephens Coberly 1964|832 Brendan Wheeler McDonnell 1989|949 Lorna Louise McDonnell 1991|948 Cooper Murray McDonnell 1994|950 Monroe Price McDonnell 2000
845|831 Clayton Kyle|830 Emily Kyle 1982|829 Clayton Kyle III 1985|954 Jackson Kyle 1990
844|951 Jill A Kearney 1957|952 Nora McDonnell 1992|953 Kearny McDonnell 1994
843|828 Cyrus Roberts Vance Jr. 1955|827 Simon Vance 1988|826 Clare Vance 1990
842|825 Samuel Huntting Harper 1956|824 Henry Adams Harper 1988|955 Quinn McDonnell Harper 1990|956 Eliot Emery Harper 1993
841|957 Kerry Brady
839|402000503376 Courtney Howell 1969
822|819 Mary O'Neal 1947|818 Megan Mary McDonnell 1968|817 Charles Edward McDonnell III 1971
821|816 Gavin Brackenridge Jr 1944|815 Kathryn Brackenridge 1981
820|814 William Dean Genge II 1953|813 William Genge 1984|812 Tyler Genge 1986
801|795 Katherine Hill Hart 1955|967 Martha Murtaugh McDonnell 1992|966 Kathrine “Kit” Randolph McDonnell 1993
800|794 Timothy Fairfax Haley 1951|793 Meegan Anne Haley 1985|792 Timothy Sean Haley 1989-2024
799|968 Kimberly Anne Steinbruck 1967|1901 Anna McDonnell 2002|1900 Ford McDonnell 2005
798|791 Mary Lynn O'Gorman 1957|790 Ryan Murtaugh McDonnell 1988|969 Adair Ford McDonnell 1990
797|789 Edwin John Hull III 1953|788 Sheila Anne Hull 1986|787 Edwin John Hull IV 1987|786 Anne McDonnell Hull 1989|970 Hope Harrington Hull 1991
796|785 Ashlie MacLaverty 1961|784 Sean Francis McDonnell 1987|783 Patrick Ford McDonnell 1988|782 Bridget Maureen McDonnell 1990|971 Morgan David McDonnell 1992|1899 Mary Claire McDonnell 1997
806|805 Robert Joseph Enstad 1953|804 George Philip Enstad 1987|803 Phoebe McDonnell Enstad 1989
753|744 David Jerome Ryder 1955|743 Nicholas Ryder 1987|742 Caroline Ryder 1990
754|741 Michael Maurice Azarian 1945|740 Charlotte Alexandra Azarian 1990|972 Peter Michael Azarian 1992
752|747 Margaret Ann Rourke 1960|746 Maureen Murphy 1987|745 James McDonnell Murphy 1988|974 Connor Robert Murphy 1992|973 Kevin Rourke Murphy 1995
751|749 Joseph Edward Cox 1948|748 Margaret Mary Cox 1990|975 Megan Murphy Cox 1992|402297132400 James Cox 2002|1902 Katie Cox 1995
750|1084 Ryan Patrick Dooley 1972|400188595237 Patrick Dooley|400188595236 Colleen Dooley
12513952177|12788344369 Marianna Stabler Webb 1963|1083 Kate Miller McDonnell 1996|402303228391 Margret Williams McDonnell 1999
12513953384|12527724884 Jay Wheeler Stewart 1960|734 Max McDonnell Stewart 1989|977 Sam Wheeler Stewart 1992|12513944649 Gabi Daniela Stewart 1998
736|978 John Reeding Lytle Jr. 1967|979 John Brough Lytle 1996|12513757071 Tucker McDonnell Lytle, Jr. 1997|12513757540 Victoria Dixon Lytle, Jr. 2008
`
const extendedRoots=[],secondCousins=[]
const relId=code=>String(code).length>6?String(code):'1241850'+String(code).padStart(4,'0')
const relative=code=>people.find(p=>p.id===relId(code))
const parseGroup=(data,depth)=>{
 for(const text of data.trim().split('\n')){
  const fields=text.split('|'),rootCode=fields[0].split(' ')[0]
  let head=depth?relative(rootCode):null
  const top=depth?people[head.line]:null
  const trunk=depth?top.trunk:rootCode==='1014'?0:+rootCode>=1100?50:15
  const group=fields.map((field,n)=>{
   if(depth&&n===0)return head.i
   const [,code,name,b='',d='']=field.match(/^(\d+) (.*?)(?: (\d{4})(?:-(\d{4}))?)?$/)
   const id=relId(code),i=people.length,kin=n===0?'Grandparent’s sibling':n===1?'Partner in tree':depth?'Second cousin':'First cousin once removed'
   const p={i,id,name,first:name.split(' ')[0],alias:'',b,d,bp:'',dp:'',parents:[],children:[],trunk,
    branch:trunk===50?'Ryan':trunk===15?'McDonnell':'Hennessy',extended:true,kin,
    living:!d&&(!b||+b>1910),url:'https://www.ancestry.com/family-tree/person/tree/31301314/person/'+id}
   people.push(p)
   if(!n)head=p
   p.line=depth?head.line:head.i
   if(depth&&n>1)secondCousins.push(i)
   return i
  })
  if(!depth){
   extendedRoots.push(head.i)
   head.parents=[...people[trunk].parents]
   for(const parent of head.parents){
    const p=people[parent];if(!p.children)p.children=[trunk]
    p.children.push(head.i);p.children.sort((a,b)=>+people[a].b.slice(-4)-(+people[b].b.slice(-4)))
   }
  }
  if(group.length>1){
   const partner=people[group[1]]
   head.partner=partner.i;partner.partner=head.i
   partner.children=head.children=group.slice(2)
   for(const id of head.children)people[id].parents=group.slice(0,2)
  }
 }
}
parseGroup(branches6,0)
parseGroup(second6,1)
