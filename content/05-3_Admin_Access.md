---
layout: default
title: Admin Access
parent: Deposit in UBC Borealis
nav_order: 3
---

# Admin Access in UBC Borealis
{: .no_toc}

Some users, such as data managers or curators, have more options to customize and control the way their Dataverse (AKA "collection") look and acts. To get admin access to your collection, please reach out to us at `research.data@ubc.ca`.


<details open markdown="block">
  <summary>
    Table of Contents
  </summary>
  {: .text-delta }
 - TOC
{:toc}
</details>

{% include borealis-pdf.html id="admin-access" collapsed=true %}

{% include borealis-pdf.html id="role-allocation" collapsed=true intro='Setting up roles for your team? Check out our role allocation one-pager!' %}

{% include borealis-pdf.html id="curators-checklist" collapsed=true intro="Reviewing deposits in your collection? Use our curator's checklist." %}


---

## Create A New (Sub-)Collection

From the main page of the collection, within which you’d like to create a sub-collection (for example, the *Research Commons Workshops Dataverse*), click `+Add Data` > `New Dataverse` to create a sub-collection.

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-create-dataverse.png" width="550"/> </p> 

Fill in the form with your desired specifications, and click `Create Dataverse`. 
 
The collection can then be accessed from the `Dataverses` link in the filter column to the left, or simply by navigating to your name (top right), then `My Data` from the drop-down options.

<br>

## Customize a Collection

Please be sure that you are within your own collection or a collection you have permissions for. If you are not able to edit, you may be in 'UBC Borealis', which is the default. In this case, search your collection using the search bar. 

On the main page for the collection you want to customize, click the `Edit` button and you will then see a dropdown menu with several options:

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-edit-dataverse.png" width="550"/> </p> 

<br>


### <a style="font-size:17px">General Information </a>
{: .label .label-yellow }


<p style="margin-top:15px"></p>

You can change basic information about the Borealis collection, such as:

- Collection name
- URL
- Category (institutional, lab, research group...)
- Affiliation
- Add a logo for your research group
- Description
- Contact Information
- Metadata Fields (that are available or required for data deposit)

<br>


### <a style="font-size:17px">Theme + Widgets</a>
{: .label .label-yellow }

### Theme
{: .no_toc}

You can change the look of the collection, including a colour scheme, adding a logo, tagline, and website link. You can also choose to inherit the theme from UBC Borealis. See below for the UBC Farm Borealis collection as an example.

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-theme.png" width="550"/> </p> 

<p style="margin-top:15px"></p>



### Widgets
{: .no_toc}

If you want to display your collection or dataset on your personal or project website, Borealis provides code for two widgets:

1. Dataverse collection <b>Search Box Widget</b> allows users to search your collection without leaving your site
2. Dataverse collection <b>Listings Widget</b> shows all your collections and datasets and allows users to view their contents and even download files directly from your site.  

    An example of a listings Widget from our colleagues at the UBC Housing Research Collaborative:

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-listing-widget.png" width="550"/> </p> 

How to get the widget code?
{: .label .label-green }

1. Go to the main page of a published collection or dataset,
2. `Edit` > `Theme & Widgets` or `Thumbnail & Widgets`> `Widgets` tab,
3. Copy the code displayed and paste it into your website’s HTML code.


<br>


### <a style="font-size:17px">Permissions</a>
{: .label .label-yellow }

<p style="margin-top:15px"></p>

Here you can refine who has access to your Borealis collection and what actions they can perform. 

The Permissions page has the following tabs:

- <b>Permissions</b>: Clicking `Edit Access` allows you to decide who can create new sub-collections and datasets. You can also set the Role that is automatically assigned to those depositing datasets, which determines their editing permissions (recommended role: Contributor).

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-edit-access.png" width="550"/> </p> 

- <b>Users/Groups</b> allows you to `Assign Roles to Users/Groups` (must know their user/group name) or `Remove Assigned Role`. 

- <b>Roles</b> show you the permitted actions for each role. UBC Borealis has eight possible roles with differing levels of permissions. Please reach out to us at `research.data@ubc.ca` to help you decide what roles to assign within your collection.

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-roles.png" width="550"/> </p> 

<br>

### <a style="font-size:17px">Groups</a>
{: .label .label-yellow }

<p style="margin-top:15px"></p>

If you need to assign different roles to many different users (e.g. multiple collaborators, research groups), `Create Group` can streamline the process. 

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-create-group.png" width="550"/> </p> 

1. Click `+ Create Group`
2. Assign the group a name, identifier, and description
3. Type the users' names or user IDs in `Users/Groups`, and the Borealis collection will suggest matching users. 

Once the group is created, you can Edit or Delete it from the Groups page. Groups can then be assigned Roles from the Permissions page (described above).


<br>


### <a style="font-size:17px">Dataset Templates</a>
{: .label .label-yellow }

<p style="margin-top:15px"></p>

If you will be uploading a lot of files with *some identical metadata* (e.g. several files in a series with the same authors, dates, keywords, etc), you can create custom templates to **autofill** those fields. 

In the collection where you want the template, click  `+ Create Dataset Template`. This will open a form with every possible metadata field. 

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-template.png" width="550"/> </p> 

1. Fill in the fields with the information you want to be autofilled for all datasets using that Template. 

2. Give the Template a name

3. Click `Save + Add Terms`. Next, you will fill in any terms, conditions, or requirements for using data assigned that Template. 

4. To finish, click `Save Dataset Template`. The Template will now appear on the Dataset Templates page, where it can be viewed, edited, or deleted.

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-template-terms.png" width="550"/> </p> 


<br>


### <a style="font-size:17px">Dataset Guestbooks</a>
{: .label .label-yellow }

<p style="margin-top:15px"></p>

Guestbooks is another way to *further control* your data access. 

The example below shows how our colleagues at the <a href="https://borealisdata.ca/dataverse/UBC_CSFS">Centre for Sustainable Food Systems at UBC Farm</a> manage datasets within their collection. 

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-guestbook-terms.png" width="550"/> </p> 

Once you create a Guestbook, when a user attempts to download a dataset, a popup will ask them for information you specify: name, email, institution, position, or custom questions. Any of these questions can be set as "required" to permit the download.

<p style="margin-top:25px;margin-left:30px">
<img src="figures/borealis-guestbook.png" width="550"/> </p> 

<br>

---

Need help?
{: .label .label-blue }
  Please reach out to `research.data@ubc.ca` for assistance with any of your research data questions.




