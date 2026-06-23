# Task CRUD App

## Përshkrimi

Ky projekt është një aplikacion i thjeshtë për menaxhimin e detyrave (Tasks), i zhvilluar me React Native dhe i lidhur me një ASP.NET Core Web API të krijuar në .NET. Aplikacioni mundëson shtimin, shfaqjen, përditësimin, ndryshimin e statusit dhe fshirjen e detyrave.

## Teknologjitë e përdorura

### Frontend

* React Native
* TypeScript
* Axios

### Backend

* ASP.NET Core Web API (.NET)
* Entity Framework Core
* SQL Server

## Funksionalitetet

* Shfaqja e të gjitha detyrave nga databaza
* Shtimi i një detyre të re
* Përditësimi i të dhënave të një detyre
* Ndryshimi i statusit të detyrës (Done / Not Done)
* Fshirja e një detyre
* Sinkronizimi i të dhënave përmes API-së

## Endpoint-et e API-së

### Marrja e të gjitha detyrave

GET /api/Task

### Shtimi i një detyre

POST /api/Task

### Ndryshimi i statusit të detyrës

PATCH /api/Task/{id}

### Fshirja e një detyre

DELETE /api/Task/{id}

## Databaza

Për ruajtjen e të dhënave është përdorur SQL Server së bashku me Entity Framework Core. Çdo detyrë përmban këto fusha:

* Id
* Title
* Description
* IsCompleted
* CreatedAt

## Mënyra e funksionimit

Aplikacioni React Native komunikon me ASP.NET Core Web API përmes kërkesave HTTP duke përdorur Axios. API-ja kryen operacionet CRUD dhe ruan ndryshimet në SQL Server. Pas çdo veprimi, lista e detyrave rifreskohet për të shfaqur të dhënat më të fundit.

## Çfarë është praktikuar në këtë projekt

* Krijimi i një REST API me ASP.NET Core
* Përdorimi i Entity Framework Core
* Lidhja me SQL Server
* Operacionet CRUD
* Dërgimi i kërkesave HTTP me Axios
* Komunikimi ndërmjet React Native dhe .NET API
* Menaxhimi i të dhënave nga databaza
